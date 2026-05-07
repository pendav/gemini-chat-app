"use client";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ChatHeader from "@/components/chat/ChatHeader";
import MessageList from "@/components/chat/MessageList";
import ChatInput from "@/components/chat/ChatInput";

export default function ChatPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [messages, setMessages] = useState<{ role: string; content: string }[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(false);

  // Seguridad: Redirigir si no hay sesión
  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/signin");
  }, [status, router]);

  const handleSendMessage = async (text: string) => {
    const userMessage = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ prompt: text }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.text },
      ]);
    } catch (error) {
      console.error("Error al conectar con Gemini:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (status === "loading")
    return <p className="p-10 text-center">Validando acceso...</p>;

  return (
    <div className="flex flex-col h-screen max-h-screen">
      <ChatHeader userImage={session?.user?.image} />

      <MessageList messages={messages} isLoading={isLoading} />

      <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
    </div>
  );
}
