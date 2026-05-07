"use client";
import { useRouter } from "next/navigation";

interface ChatHeaderProps {
  userImage?: string | null;
}

export default function ChatHeader({ userImage }: ChatHeaderProps) {
  const router = useRouter();
  return (
    <header className="bg-white border-b p-4 flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-3">
        {userImage && (
          <img src={userImage} className="w-8 h-8 rounded-full" alt="avatar" />
        )}
        <span className="font-semibold text-gray-700">
          Gemini 2.5 Flash Chat
        </span>
      </div>
      <button
        onClick={() => router.push("/profile")}
        className="text-sm text-blue-600 hover:bg-blue-50 px-3 py-1 rounded-md transition"
      >
        Ver Perfil
      </button>
    </header>
  );
}
