import { Server } from "socket.io";
import cookie from "cookie";
import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";
import {generateResponse, generateVector} from "../services/ai.service.js";
import messageModel from '../models/message.model.js';
import {createMemory, queryMessage} from "../services/pinecon.service.js"
import chatCreater from "../services/chatCreate.service.js";

const initializeSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
      credentials: true,
    },
    transports: ["websocket"]
  });

  io.use(async (socket, next) => {
    try {
      const cookies = socket.handshake.headers?.cookie
        ? cookie.parse(socket.handshake.headers?.cookie)
        : {};
      if (!cookies.token) {
        return next(new Error("Authentication error: No token"));
      }

      const decoded = jwt.verify(cookies.token, process.env.JWT_SECRET);
      const user = await userModel.findById(decoded._id).select("-password");
        if (!user) {
            return next(new Error("Authentication error: User not found"));
        }

      socket.user = user;

      next();
    } catch (err) {
      console.error("Socket auth error:", err.message);
      next(new Error("Authentication error"));
    }
  });

  io.on("connection", (socket) => {

    console.log("✅ connected to socket", socket.id)

    socket.on("create-chat", async(data)=>{
      try { 
        const chat = await chatCreater(data, socket.user._id.toString());
        socket.emit("chat-response", {
          chatId: chat._id.toString(),
          tittle: chat.tittle,
          userId: chat.user.toString(),
        });
      } catch (err) {
        console.log(err);
        socket.emit("chat-error", {message: "Something Wrong."})
      }
    })

    socket.on("ai-message", async (messagePayload)=>{
        const [message, vectors] = await Promise.all([
          messageModel.create({
            convertionId: messagePayload.convertionId,
            user: socket.user._id,
            content: messagePayload.content,
            role: "user",
          }),
          generateVector(messagePayload.content),
        ]);
        const memory = await queryMessage({
            queryVector: vectors,
            limit:5,
            metadata: {
                user: socket.user._id
            }
        })

        await createMemory({
          vectors,
          messageId: message._id,
          metadata: {
            chat: messagePayload.convertionId,
            user: socket.user._id,
            text: messagePayload.content,
          },
        });

        const chatHistory = (
          await messageModel
            .find({ convertionId: messagePayload.convertionId })
            .sort({ createdAt: -1 })
            .limit(15)
            .lean()
        ).reverse();

          const stm = chatHistory.map((item) => {
            return {
              role: item.role,
              parts: [{ text: item.content }],
            };
          });

          const ltm = [{
            role: "user",
            parts: [{text: `these are some previous message from the chat, use them to generate a response
                ${memory.map(item=> item.metadata.text).join("\n")}
                `}]
          }]
        const response = await generateResponse([...ltm,...stm])
        socket.emit("ai-response", {
            content: response
        });
        
        const resMessage = await messageModel.create({
          convertionId: messagePayload.convertionId,
          user: socket.user._id,
          content: response,
          role: "model",
        });
        const responseVectors = await generateVector(response)
        await createMemory({
          vectors: responseVectors,
          messageId: resMessage._id,
          metadata: {
            chat: messagePayload.convertionId,
            user: socket.user._id,
            text: response,
          },
        }); 

    })

    socket.on("disconnect", () => {
      console.log(`❌ Client disconnected: ${socket.id}`);
    });
  });
};

export default initializeSocket;
