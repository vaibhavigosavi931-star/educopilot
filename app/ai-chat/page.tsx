"use client";

import { FormEvent, useState } from "react";

type Message = {
    role: "user" | "assistant";
    text: string;
};

const defaultMessages: Message[] = [
    {
        role: "assistant",
        text: "Welcome to Premium Chat. Ask anything and get a clean, fast answer.",
    },
];

export default function Page() {
    const [messages, setMessages] = useState<Message[]>(defaultMessages);
    const [draft, setDraft] = useState("");
    const [isSending, setIsSending] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!draft.trim()) return;

        const userMessage: Message = { role: "user", text: draft.trim() };
        setMessages((current) => [...current, userMessage]);
        setDraft("");
        setIsSending(true);

        window.setTimeout(() => {
            setMessages((current) => [
                ...current,
                {
                    role: "assistant",
                    text:
                        "Thanks for your question. This is a premium-styled chat interface ready to be wired to your AI backend.",
                },
            ]);
            setIsSending(false);
        }, 600);
    };

    return (
        <main className="min-h-screen bg-slate-950 text-slate-100 p-6">
            <section className="mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-sm">
                <div className="mb-6 flex flex-col gap-3 rounded-3xl bg-gradient-to-r from-slate-800 to-slate-900 p-6 text-slate-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-[0.32em] text-sky-300/80">Premium ChatGPT-inspired</p>
                            <h1 className="mt-2 text-3xl font-semibold">AI Classroom Assistant</h1>
                        </div>
                        <span className="rounded-full bg-sky-600/15 px-3 py-1 text-sm text-sky-200">Premium</span>
                    </div>
                    <p className="text-slate-400">
                        Type a question and get a fast, elegant response. Use this interface to connect to your AI service.
                    </p>
                </div>

                <div className="mb-4 max-h-[60vh] space-y-4 overflow-y-auto rounded-3xl border border-slate-800 bg-slate-950/70 p-4">
                    {messages.map((message, index) => (
                        <div
                            key={index}
                            className={`rounded-3xl p-4 shadow-sm ${message.role === "user"
                                    ? "bg-slate-800 text-slate-100 self-end"
                                    : "bg-slate-900/90 text-slate-200"
                                }`}
                        >
                            <p className="text-sm leading-6">{message.text}</p>
                        </div>
                    ))}
                    {isSending && (
                        <div className="rounded-3xl bg-slate-900/90 p-4 text-slate-400">
                            Typing...
                        </div>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-3xl bg-slate-950/90 p-4">
                    <label htmlFor="chat-input" className="text-sm text-slate-400">
                        Ask your premium assistant
                    </label>
                    <div className="flex gap-3">
                        <input
                            id="chat-input"
                            value={draft}
                            onChange={(event) => setDraft(event.target.value)}
                            placeholder="Explain photosynthesis, create a lesson plan, or get coding help..."
                            className="flex-1 rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-500"
                        />
                        <button
                            type="submit"
                            disabled={isSending}
                            className="rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-700"
                        >
                            Send
                        </button>
                    </div>
                </form>
            </section>
        </main>
    );
}
