"use client";
import { signIn } from "next-auth/react";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg border border-gray-100 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Bienvenido</h1>
        <p className="text-gray-500">
          Inicia sesión para acceder a tu panel y al chat de IA.
        </p>

        <button
          onClick={() => signIn("google", { callbackUrl: "/profile" })}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-all shadow-sm"
        >
          <img
            src="https://authjs.dev/img/providers/google.svg"
            className="w-5"
            alt="Google"
          />
          Continuar con Google
        </button>
      </div>
    </div>
  );
}
