export const SITE = {
  name: "YatiBot",
  tagline: "Tu asistente de trámites bolivianos",
  description:
    "Requisitos, pasos y costos de trámites bolivianos — nacionales, departamentales y municipales — verificados contra fuentes oficiales. Preguntale a Yati.",
  // Set NEXT_PUBLIC_SITE_URL when the domain is decided
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://yatibot.bo",
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
  playStoreUrl: process.env.NEXT_PUBLIC_PLAY_STORE_URL || "",
};
