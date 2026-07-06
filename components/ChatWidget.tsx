"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  chatId?: string | null;
  sources?: string[];
  suggestedFollowups?: string[];
  feedback?: 1 | -1 | null;
}

const SUGGESTED = [
  "¿Qué necesito para sacar mi cédula de identidad?",
  "¿Cuánto cuesta renovar la licencia de conducir?",
  "¿Cómo saco mi NIT como persona natural?",
  "Requisitos para licencia de funcionamiento en La Paz",
];

export function ChatWidget({ initialQuestion }: { initialQuestion?: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const sentInitial = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  useEffect(() => {
    if (initialQuestion && !sentInitial.current) {
      sentInitial.current = true;
      void send(initialQuestion);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuestion]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const history = messages.slice(-4).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", content: trimmed },
    ]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${SITE.apiUrl}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          sessionId: sessionId ?? undefined,
          history,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();

      setSessionId(json.data.sessionId);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: json.data.response,
          chatId: json.data.chatId,
          sources: json.data.sources,
          suggestedFollowups: json.data.suggestedFollowups,
          feedback: null,
        },
      ]);
    } catch {
      setError(
        "No pude procesar tu consulta. Verificá tu conexión e intentá de nuevo."
      );
    } finally {
      setLoading(false);
    }
  }

  async function sendFeedback(messageId: string, feedback: 1 | -1) {
    const msg = messages.find((m) => m.id === messageId);
    if (!msg?.chatId) return;
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, feedback } : m))
    );
    try {
      await fetch(`${SITE.apiUrl}/chat/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatId: msg.chatId, feedback }),
      });
    } catch {
      // best-effort analytics
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {messages.length === 0 ? (
          <div className="mx-auto flex max-w-md flex-col items-center gap-4 pt-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft">
              <svg
                viewBox="0 0 24 24"
                className="h-8 w-8 text-primary"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M9 2h6v3h3v3h4v8h-4v3h-3v3H9v-3H6v-3H2V8h4V5h3V2zm2 7v6h2V9h-2z" />
              </svg>
            </div>
            <p className="font-display text-lg font-semibold">
              ¿Qué trámite necesitás hacer?
            </p>
            <div className="flex flex-col gap-2">
              {SUGGESTED.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  className="rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-primary transition-colors hover:border-primary/40 hover:bg-primary-soft"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto flex max-w-2xl flex-col gap-4">
            {messages.map((m) => (
              <div key={m.id}>
                <div
                  className={
                    m.role === "user"
                      ? "ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-white"
                      : "w-fit max-w-[85%] rounded-2xl rounded-bl-sm border border-line bg-surface px-4 py-3"
                  }
                >
                  <p className="whitespace-pre-wrap text-base leading-relaxed">
                    {m.content}
                  </p>
                  {m.role === "assistant" && m.sources && m.sources.length > 0 && (
                    <p className="mt-2 border-t border-line pt-2 text-xs text-ink-soft">
                      Fuente: {m.sources.join(" · ")}
                    </p>
                  )}
                  {m.role === "assistant" && m.chatId && (
                    <div className="mt-2 flex items-center gap-3 border-t border-line pt-2 text-xs text-ink-soft">
                      ¿Te sirvió?
                      <button
                        type="button"
                        onClick={() => sendFeedback(m.id, 1)}
                        disabled={m.feedback != null}
                        aria-label="Respuesta útil"
                        className={`min-h-6 transition-colors ${m.feedback === 1 ? "text-primary" : "hover:text-primary"}`}
                      >
                        👍
                      </button>
                      <button
                        type="button"
                        onClick={() => sendFeedback(m.id, -1)}
                        disabled={m.feedback != null}
                        aria-label="Respuesta no útil"
                        className={`min-h-6 transition-colors ${m.feedback === -1 ? "text-accent" : "hover:text-accent"}`}
                      >
                        👎
                      </button>
                      {m.feedback != null && <span>¡Gracias!</span>}
                    </div>
                  )}
                </div>
                {m.role === "assistant" &&
                  m.suggestedFollowups &&
                  m.suggestedFollowups.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {m.suggestedFollowups.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => send(q)}
                          className="rounded-full border border-primary/25 bg-primary-soft px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-white"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}
            {loading && (
              <div className="w-fit rounded-2xl rounded-bl-sm border border-line bg-surface px-4 py-3 text-sm text-ink-soft">
                Buscando información…
              </div>
            )}
            {error && (
              <p role="alert" className="text-sm text-accent">
                {error}
              </p>
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <form
        className="border-t border-line bg-surface px-4 py-3"
        onSubmit={(e) => {
          e.preventDefault();
          void send(input);
        }}
      >
        <div className="mx-auto flex max-w-2xl items-center gap-2">
          <label htmlFor="chat-input" className="sr-only">
            Escribí tu pregunta sobre trámites
          </label>
          <input
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Preguntame sobre cualquier trámite…"
            maxLength={2000}
            autoComplete="off"
            className="min-h-11 flex-1 rounded-full border border-line bg-paper px-4 text-base outline-none transition-colors focus:border-primary"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            aria-label="Enviar pregunta"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-all enabled:hover:bg-primary-strong enabled:active:scale-95 disabled:opacity-40"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M10 3l6 6h-4v8H8V9H4l6-6z" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
