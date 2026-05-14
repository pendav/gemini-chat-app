"use client";

import { db } from "@/lib/db";
import { useLiveQuery } from "dexie-react-hooks";
import { toast } from "sonner";

interface ChatSidebarProps {
  currentChatId?: number;
  onSelectChat: (id: number | null) => void;
  userEmail: string;
}

export default function ChatSidebar({
  currentChatId,
  onSelectChat,
  userEmail,
}: ChatSidebarProps) {
  // Obtenemos los chats del usuario, ordenados por fecha de actualización (más recientes primero)
  const chats = useLiveQuery(
    () =>
      db.chats
        .where("userEmail")
        .equals(userEmail)
        .reverse()
        .sortBy("updatedAt"),
    [userEmail]
  );

  const createNewChat = () => {
    // Al setear en null, el componente padre sabe que debe mostrar la pantalla de bienvenida
    // y crear un nuevo registro en la DB al enviar el primer mensaje.
    onSelectChat(null);
  };

  const deleteChat = async (id: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("Intentando eliminar chat con ID:", id);

    // En lugar de confirm(), disparamos un Toast de confirmación personalizado
    toast.warning("¿Eliminar conversación?", {
      description: "Esta acción borrará todos los mensajes permanentemente.",
      action: {
        label: "Eliminar",
        onClick: async () => {
          try {
            await db.messages.where("chatId").equals(id).delete();
            await db.chats.delete(id);

            if (currentChatId === id) {
              onSelectChat(null);
            }
            toast.success("Conversación eliminada correctamente");
          } catch (error) {
            toast.error("No se pudo eliminar la conversación");
          }
        },
      },
      cancel: {
        label: "Cancelar",
        onClick: () => console.log("Borrado cancelado"),
      },
    });
  };

  return (
    <aside className="w-64 bg-[#202123] text-gray-200 flex flex-col h-full border-r border-white/10">
      {/* Botón de Nueva Conversación */}
      <button
        onClick={createNewChat}
        className="m-3 p-3 flex items-center gap-3 border border-white/20 rounded-md hover:bg-gray-500/10 transition-colors duration-200 text-sm font-medium"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v16m8-8H4"
          />
        </svg>
        Nuevo Chat
      </button>

      {/* Lista de Chats */}
      <div className="flex-1 overflow-y-auto px-2 custom-scrollbar">
        <h3 className="px-3 pt-4 pb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Historial
        </h3>

        <div className="space-y-1">
          {chats?.length === 0 ? (
            <p className="px-3 py-2 text-xs text-gray-500 italic">
              No hay chats recientes
            </p>
          ) : (
            chats?.map((chat) => (
              <div
                key={chat.id}
                onClick={() => onSelectChat(chat.id!)}
                className={`group flex items-center justify-between p-3 rounded-lg cursor-pointer text-sm transition-all duration-200 ${
                  currentChatId === chat.id
                    ? "bg-[#343541] text-white"
                    : "hover:bg-[#2A2B32] text-gray-300 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3 truncate">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 flex-shrink-0 opacity-60"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                  </svg>
                  <span className="truncate">
                    {chat.title || "Conversación vacía"}
                  </span>
                </div>

                {/* Botón de Borrar (visible solo al pasar el mouse) */}
                <button
                  onClick={(e) => deleteChat(chat.id!, e)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-opacity duration-200"
                  aria-label="Eliminar chat"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Footer del Sidebar (Opcional) */}
      <div className="p-4 border-t border-white/10 text-xs text-gray-500">
        Persistencia local via IndexedDB
      </div>
    </aside>
  );
}
