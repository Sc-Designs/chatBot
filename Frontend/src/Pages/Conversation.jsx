import React, { useContext, useEffect, useRef, useState } from "react";
import { PiApproximateEqualsLight } from "react-icons/pi";
import { BiSolidEdit } from "react-icons/bi";
import { FaLocationArrow } from "react-icons/fa";
import { messageContext } from "../context/message";
import { socketContext } from "../context/socketInfo";
import { receiveMessage, sendMessage } from "../socket/socket";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const Conversation = () => {
  const { message } = useContext(messageContext);
  const { socketInfo } = useContext(socketContext);

  const textareaRef = useRef(null);
  const containerRef = useRef(null);
  const endOfMessagesRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // Add new user messages from context
  useEffect(() => {
    if (message) {
      setMessages((prev) => [...prev, message]);
    }
  }, [message]);

  // Auto-resize textarea
  const handleInput = () => {
    const textarea = textareaRef.current;
    const container = containerRef.current;
    textarea.style.height = "auto";
    const maxHeight = 200;
    const newHeight = Math.min(textarea.scrollHeight, maxHeight);
    textarea.style.height = `${newHeight}px`;

    container.style.borderRadius =
      textarea.scrollHeight > 40 ? "20px" : "9999px";
  };

  // Send user message
  const handleSend = () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text: input }]);
    sendMessage("ai-message", {
      convertionId: socketInfo.chatId,
      content: input,
    });
    setInput("");
    textareaRef.current.style.height = "40px";
  };

  // Receive AI response
  useEffect(() => {
    receiveMessage("ai-response", (data) => {
      setMessages((prev) => [...prev, { role: "model", text: data.content }]);
    });
  }, []);

  // Handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Scroll to bottom on new message
  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="w-full h-screen bg-zinc-100 text-black dark:bg-zinc-950 dark:text-white transition-colors duration-500">
      <div className="fixed w-15 h-full flex flex-col gap-y-5 items-center py-5 bg-zinc-300 dark:bg-zinc-900">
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

      <div className="w-full h-full relative flex justify-center">
        <div className="conversation h-full w-2/3 flex flex-col gap-y-2 px-4 pt-2 pb-20 overflow-y-auto">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`max-w-[70%] px-4 py-2 h-fit text-base break-words whitespace-pre-wrap ${
                msg.role === "user"
                  ? "ml-auto bg-black rounded-2xl rounded-br-none text-white dark:bg-zinc-800"
                  : "mr-auto bg-black rounded-2xl rounded-bl-none text-white dark:bg-zinc-800"
              }`}>
              <ReactMarkdown
                components={{
                  code({ node, inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || "");
                    return !inline && match ? (
                      <SyntaxHighlighter
                        style={oneDark}
                        language={match[1]}
                        PreTag="div"
                        {...props}>
                        {String(children).replace(/\n$/, "")}
                      </SyntaxHighlighter>
                    ) : (
                      <code
                        className="bg-gray-800 text-white px-1 py-0.5 rounded"
                        {...props}>
                        {children}
                      </code>
                    );
                  },
                }}>
                {msg.text}
              </ReactMarkdown>
            </div>
          ))}
          <div ref={endOfMessagesRef}></div>
        </div>

        <div
          ref={containerRef}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 w-1/2 h-fit flex border-1 transition-all duration-500 ease-in-out border-black/10 dark:border-white/10 gap-x-1 rounded-full items-end mt-5 px-4 py-2 text-black dark:text-white bg-zinc-200 dark:bg-zinc-900">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="ask anything in your mind . . ."
            onInput={handleInput}
            className="w-full px-2 py-1 text-lg placeholder:text-zinc-900 dark:placeholder:text-zinc-500 transition-[height] duration-500 ease-in-out font-Satoshi border-none outline-none resize-none overflow-y-auto bg-transparent"
            style={{ maxHeight: "200px", minHeight: "40px" }}></textarea>
          <button
            onClick={handleSend}
            className="bg-black dark:bg-white rounded-full cursor-pointer text-white dark:text-black px-6 py-3">
            <FaLocationArrow />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Conversation;
