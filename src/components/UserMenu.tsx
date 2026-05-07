"use client";
import { signIn, signOut, useSession } from "next-auth/react";

export default function UserMenu() {
  const { data: session } = useSession();

  if (session) {
    return (
      <div className="flex items-center gap-4 p-2 bg-white rounded-lg border shadow-sm">
        {session.user?.image && (
          <img
            src={session.user.image}
            alt="Profile"
            className="w-10 h-10 rounded-full border-2 border-blue-500"
          />
        )}
        <div className="hidden md:block">
          <p className="text-sm font-bold text-gray-800">
            {session.user?.name}
          </p>
          <p className="text-xs text-gray-500">{session.user?.email}</p>
        </div>
        <button
          onClick={() => signOut()}
          className="ml-2 text-xs bg-red-50 text-red-600 px-3 py-1 rounded hover:bg-red-100 transition"
        >
          Salir
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => signIn("google")}
      className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition shadow-md"
    >
      Entrar con Google
    </button>
  );
}
