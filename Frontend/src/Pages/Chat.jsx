import React, { useContext, useEffect, useRef, useState } from "react";
import { PiApproximateEqualsLight } from "react-icons/pi";
import { BiSolidEdit } from "react-icons/bi";
import { FaLocationArrow } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { messageContext } from "../context/message";
import { receiveMessage, sendMessage } from "../socket/socket";
import { socketContext } from "../context/socketInfo";

const Chat = () => {
  const { setmessage } = useContext(messageContext);
  const { setSocketInfo } = useContext(socketContext);
  const navigate = useNavigate();
  const [text, settext] = useState("");
  const lastMessageRef = useRef("");

  const wellcomeNote = [
    "Welcome aboard, this is Roxi AI!",
    "Hello there 👋 You’ve entered Roxi AI.",
    "Welcome! Roxi AI at your service 🤖",
    "Greetings! You’re now connected with Roxi AI.",
    "Welcome, the future is here with Roxi AI.",
    "Hey! Roxi AI is ready to assist you ✨",
    "Welcome traveler, Roxi AI awaits!",
  ];

  const [randomNote] = useState(
    wellcomeNote[Math.floor(Math.random() * wellcomeNote.length)]
  );

  const textareaRef = useRef(null);
  const containerRef = useRef(null);

  const handleInput = () => {
    const textarea = textareaRef.current;
    const container = containerRef.current;
    textarea.style.height = "auto";
    const maxHeight = 200;
    const newHeight = Math.min(textarea.scrollHeight, maxHeight);
    textarea.style.height = `${newHeight}px`;

    if (textarea.scrollHeight > 40) {
      container.style.borderRadius = "20px";
    } else {
      container.style.borderRadius = "9999px";
    }
  };
    const handleKeyDown = (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        nextpage();
      }
    };
  const nextpage = async ()=>{
    const data = text.slice(0,5);
    lastMessageRef.current = text;
    sendMessage("create-chat", data);
    setmessage({ role: "user", text});
  }
  useEffect(() => {
    const handleChatResponse = (data) => {
      setSocketInfo(data);
      sendMessage("ai-message", {
        convertionId: data.chatId,
        content: lastMessageRef.current,
      });
      navigate(`/chat/${data.chatId}`);
    };

    receiveMessage("chat-response", handleChatResponse);
  }, []);


  return (
    <div className="w-full h-screen bg-zinc-100 text-black dark:bg-zinc-950 dark:text-white transition-colors duration-500">
      <div className="fixed w-15 h-full flex flex-col gap-y-5 items-center py-5 bg-zinc-900">
        <abbr title="Roxi">
          <PiApproximateEqualsLight className="text-4xl" />
        </abbr>
        <abbr title="New Chat">
          <BiSolidEdit className="text-2xl" />
        </abbr>
        <abbr title="Account" className="absolute bottom-5">
          <div className="w-10 h-10 rounded-full bg-green-400"></div>
        </abbr>
      </div>

      <div className="w-full h-full flex flex-col items-center justify-center gap-y-5">
        <h1 className="text-5xl font-Chillax">{randomNote}</h1>

        <div
          ref={containerRef}
          className="w-1/2 h-fit flex border-1 transition-all duration-500 ease-in-out border-black/10 dark:border-white/10 gap-x-1 rounded-full items-end mt-5 px-4 py-2 text-black dark:text-white bg-zinc-200 dark:bg-zinc-900">
          <textarea
            ref={textareaRef}
            value={text}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder="ask anything in your mind . . ."
            onInput={(e) => {
              e.preventDefault();
              settext(e.target.value);
              handleInput();
            }}
            className="w-full px-2 py-1 text-lg placeholder:text-zinc-900 dark:placeholder:text-zinc-500  transition-[height] duration-500 ease-in-out font-Satoshi border-none outline-none resize-none overflow-y-auto bg-transparent"
            style={{ maxHeight: "200px", minHeight: "40px" }}></textarea>
          <button
            onClick={nextpage}
            disabled={!text.trim()}
            className={`${
              text.trim()
                ? "bg-black dark:bg-white cursor-pointer"
                : "bg-zinc-400 dark:bg-zinc-700 cursor-not-allowed"
            } rounded-full text-white dark:text-black px-6 py-3`}>
            <FaLocationArrow />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
