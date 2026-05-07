"use client";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function ProfilePage() {
  const { data: session, status } = useSession();

  if (status === "loading")
    return <p className="text-center mt-10">Cargando...</p>;
  if (!session) return <p className="text-center mt-10">No autorizado</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm p-8">
        <div className="flex items-center gap-6 mb-8">
          <img
            src={session.user?.image || ""}
            className="w-24 h-24 rounded-full border-4 border-blue-500"
            alt="Avatar"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {session.user?.name}
            </h2>
            <p className="text-gray-500">{session.user?.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/chat"
            className="block p-4 bg-blue-600 text-white rounded-xl text-center font-bold hover:bg-blue-700 transition"
          >
            Ir al Chat Personalizado
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: "/auth/signin" })}
            className="block p-4 bg-gray-200 text-gray-700 rounded-xl text-center font-bold hover:bg-gray-300 transition"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  );
}
