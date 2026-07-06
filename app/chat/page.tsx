import type { Metadata } from "next";
import { ChatWidget } from "@/components/ChatWidget";

export const metadata: Metadata = {
  title: "Preguntale a Yati",
  description:
    "Preguntá en tus palabras sobre cualquier trámite boliviano y recibí requisitos, pasos y costos al instante.",
  alternates: { canonical: "/chat" },
  robots: { index: false }, // conversational page; the SEO surface is /tramites
};

export default async function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  return (
    <div className="mx-auto h-[calc(100dvh-8rem)] max-w-3xl">
      <ChatWidget initialQuestion={q} />
    </div>
  );
}
