import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

// Inicialización con validación de API Key
const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey || "");

export async function POST(req: Request) {
  const session = await getServerSession();

  if (!session) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  console.log("Mensaje de:", session.user?.email);

  try {
    const { prompt } = await req.json();

    if (!apiKey) {
      return NextResponse.json({ error: "API Key no configurada" }, { status: 500 });
    }

    // Usamos el alias 'latest' para evitar el error 404
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ text });
  } catch (error) {
    const err = error as Error;
    console.error("Error en el servidor:", err.message);
    
    return NextResponse.json({ 
      error: "Error al procesar la solicitud", 
      details: err.message 
    }, { status: 500 });
  }
}