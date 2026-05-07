"use client";
import { useRef, useEffect } from "react";

interface Message {
  role: string;
  content: string;
}

export default function MessageList({
  messages,
  isLoading,
}: {
  messages: Message[];
  isLoading: boolean;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50"
    >
      {messages.map((m, i) => (
        <div
          key={i}
          className={`flex ${
            m.role === "user" ? "justify-end" : "justify-start"
          }`}
        >
          <div
            className={`max-w-[80%] p-3 rounded-2xl shadow-sm ${
              m.role === "user"
                ? "bg-blue-600 text-white rounded-tr-none"
                : "bg-white border text-gray-800 rounded-tl-none"
            }`}
          >
            <p className="whitespace-pre-wrap text-sm">{m.content}</p>
          </div>
        </div>
      ))}
      {isLoading && (
        <div className="flex justify-start">
          <div className="bg-gray-200 text-gray-500 p-3 rounded-2xl rounded-tl-none text-xs animate-pulse">
            Escribiendo...
          </div>
        </div>
      )}
    </div>
  );
}
