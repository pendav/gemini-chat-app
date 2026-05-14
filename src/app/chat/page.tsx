"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";

// Importación de la base de datos
import { db } from "@/lib/db";

// Importación de tus componentes modulares
import ChatSidebar from "@/components/chat/ChatSidebar";
import ChatHeader from "@/components/chat/ChatHeader";
import MessageList from "@/components/chat/MessageList";
import ChatInput from "@/components/chat/ChatInput";

export default function ChatPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // ESTADO: El ID del chat que el usuario está viendo actualmente
  const [activeChatId, setActiveChatId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // PROTECCIÓN: Redirigir si no hay sesión activa
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
  }, [status, router]);

  // PERSISTENCIA: Obtenemos los mensajes del chat activo desde IndexedDB
  // useLiveQuery hace que la UI se actualice sola cuando la DB cambia
  const messages = useLiveQuery(async () => {
    if (!activeChatId) return [];
    return await db.messages
      .where("chatId")
      .equals(activeChatId)
      .sortBy("timestamp");
  }, [activeChatId]);

  // LÓGICA: Envío de mensajes y conexión con Gemini
  const handleSendMessage = async (text: string) => {
    if (!text.trim() || !session?.user?.email) return;

    let chatId = activeChatId;

    // 1. Si no hay un chat seleccionado, creamos uno nuevo automáticamente (Auto-naming)
    if (!chatId) {
      chatId = await db.chats.add({
        title: text.substring(0, 30) + (text.length > 30 ? "..." : ""),
        updatedAt: Date.now(),
        userEmail: session.user.email,
      });
      setActiveChatId(chatId);
    }

    // 2. Guardar el mensaje del usuario en la DB local
    await db.messages.add({
      chatId: chatId!,
      role: "user",
      content: text,
      timestamp: Date.now(),
    });

    // 3. Actualizar la fecha del chat para que suba en el Sidebar
    await db.chats.update(chatId!, { updatedAt: Date.now() });

    setIsLoading(true);

    try {
      // 4. Petición a tu API de Gemini
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: text }),
      });

      if (!response.ok) throw new Error("Error en la API");

      const data = await response.json();

      // 5. Guardar la respuesta de la IA en la DB local
      await db.messages.add({
        chatId: chatId!,
        role: "assistant",
        content: data.text,
        timestamp: Date.now(),
      });
    } catch (error) {
      console.error("Error al obtener respuesta:", error);
      // Opcional: Podrías guardar un mensaje de error en la DB para el usuario
    } finally {
      setIsLoading(false);
    }
  };

  // Renderizado de carga inicial
  if (status === "loading") {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 text-black">
        <p className="animate-pulse font-medium">Sincronizando sesión...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* 1. Barra Lateral: Lista de conversaciones */}
      <ChatSidebar
        currentChatId={activeChatId || undefined}
        onSelectChat={setActiveChatId}
        userEmail={session?.user?.email || ""}
      />

      {/* 2. Área Principal: Chat */}
      <main className="flex flex-1 flex-col overflow-hidden">
        <ChatHeader userImage={session?.user?.image} />

        {/* Si no hay chat activo, mostramos un estado vacío amigable */}
        {!activeChatId && (messages?.length === 0 || !messages) ? (
          <div className="flex flex-1 flex-col items-center justify-center p-4 text-center">
            <h2 className="text-2xl font-bold text-gray-800">
              Hola, {session?.user?.name?.split(" ")[0]}
            </h2>
            <p className="text-gray-500 mt-2">
              Selecciona una conversación o escribe algo para empezar un nuevo
              chat.
            </p>
          </div>
        ) : (
          <MessageList messages={messages || []} isLoading={isLoading} />
        )}

        {/* 3. Input fijo al final */}
        <div className="border-t bg-white p-4">
          <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
        </div>
      </main>
    </div>
  );
}
