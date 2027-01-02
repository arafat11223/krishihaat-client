"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const suggestions = [
  "What crops are currently available?",
  "Show me available rice batches.",
  "Explain how to place an order.",
  "আমার এলাকায় কী কী ফসল পাওয়া যাচ্ছে?"
];

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "স্বাগতম! আমি KrishiHaat Harvest Assistant। ফসল, available batches, price এবং marketplace সম্পর্কে প্রশ্ন করতে পারো।"
    }
  ]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendMessage = async (event?: FormEvent<HTMLFormElement>, preset?: string) => {
    event?.preventDefault();

    const text = (preset ?? question).trim();
    if (!text || loading) return;

    setMessages((current) => [...current, { role: "user", content: text }]);
    setQuestion("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API}/api/ai/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Assistant request failed.");
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", content: result.data.answer }
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not connect to Harvest Assistant. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800">
      <div className="mx-auto flex min-h-[85vh] max-w-4xl flex-col">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-green-700">KRISHIHAAT MARKETPLACE</p>
            <h1 className="mt-1 text-3xl font-bold">Harvest Assistant</h1>
            <p className="mt-2 text-sm text-slate-500">
              Ask about crops, harvests, prices and available batches.
            </p>
          </div>
          <Link
            href="/batches"
            className="rounded-lg border border-green-700 px-4 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-50"
          >
            Browse Batches
          </Link>
        </header>

        <section className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-xl">
              🌾
            </div>
            <div>
              <h2 className="font-semibold">KrishiHaat Assistant</h2>
              <p className="text-xs text-green-700">Live marketplace data assistant</p>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/70 p-4 sm:p-6">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-7 ${
                    message.role === "user"
                      ? "rounded-br-sm bg-green-700 text-white"
                      : "rounded-bl-sm border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
                  Checking marketplace data...
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 bg-white p-4 sm:p-5">
            {messages.length === 1 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(undefined, suggestion)}
                    className="rounded-full border border-green-200 px-3 py-2 text-left text-xs text-green-800 transition hover:bg-green-50 disabled:opacity-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={(event) => void sendMessage(event)} className="flex gap-2">
              <input
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                maxLength={1000}
                disabled={loading}
                placeholder="Ask about crops, prices or harvest batches..."
                aria-label="Your question"
                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100 disabled:bg-slate-100"
              />
              <button
                type="submit"
                disabled={loading || !question.trim()}
                className="rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send"}
              </button>
            </form>
            <p className="mt-2 text-xs text-slate-400">
              Answers about availability and prices are based on current marketplace data.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

