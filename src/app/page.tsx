"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RootPage() {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      // Si ya está logueado, lo mandamos directo al perfil o al chat
      router.push("/profile");
    } else if (status === "unauthenticated") {
      // Si no hay sesión, el punto de entrada es el login
      router.push("/auth/signin");
    }
  }, [status, router]);

  // Mientras decide, mostramos un estado de carga limpio
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );
}