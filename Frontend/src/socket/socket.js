import { io } from "socket.io-client";

let socketInstance = null;

export const initializeSocket = () => {
  if (!socketInstance) {
    socketInstance = io(import.meta.env.VITE_API_URL || "http://localhost:3000", {
      transports: ["websocket"],
      withCredentials: true,
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      timeout: 60000,
    });


    const keepAliveId = setInterval(() => {
      if (socketInstance?.connected) socketInstance.emit("pingCheck");
    }, 20000);

    socketInstance._keepAliveId = keepAliveId;


    socketInstance.on("connect", () => {
      console.log("✅ Socket connected:", socketInstance.id);
    });

    socketInstance.on("disconnect", () => {
      console.log("❌ Socket disconnected");
    });

    socketInstance.on("connect_error", (err) => {
      console.error("⚠️ Connection error:", err);
      if (err && err.message) console.error("Connect error message:", err.message);
    });

    socketInstance.on("pongCheck", () => {
      console.log("📡 Server is alive");
    });
  }

  return socketInstance;
};

export const receiveMessage = (eventName, cb) => {
  if (!socketInstance) {
    console.error("⚠️ Socket not initialized yet");
    return;
  }
  socketInstance.on(eventName, cb);
};

export const sendMessage = (eventName, data) => {
  if (!socketInstance) {
    console.warn("⚠️ Socket not initialized yet");
    return;
  }
  socketInstance.emit(eventName, data);
};

export const removeListener = (event, callback) => {
  if (socketInstance) {
    socketInstance.off(event, callback);
  }
};

export const resetSocket = () => {
  if (socketInstance) {
    clearInterval(socketInstance._keepAliveId);
    socketInstance.disconnect();
    socketInstance = null;
  }
};

export const reconnectSocket = () => {
  return new Promise((resolve, reject) => {
    if (!socketInstance) {
      reject(new Error("Socket not initialized"));
      return;
    }

    socketInstance.connect();

    socketInstance.on("connect", () => {
      console.log("🔄 Socket reconnected successfully");
      resolve(true);
    });

    socketInstance.on("connect_error", (err) => {
      console.warn("⚠️ Socket reconnect error:", err.message);
      reject(err);
    });
  });
};


export const getSocketInstance = () => socketInstance;
