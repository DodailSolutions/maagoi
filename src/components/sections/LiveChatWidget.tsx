"use client";

import { useCallback, useEffect, useState, FormEvent } from "react";
import { MessageSquare, X, Send, UserCheck, Sparkles } from "lucide-react";

interface ChatMsg {
  sender: "visitor" | "ai" | "agent";
  senderName: string;
  text: string;
  timestamp: string;
}

const SESSION_KEY = "maagoi_chat_session_id";

export function LiveChatWidget() {
  const [open, setOpen] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [status, setStatus] = useState<string>("ai_handling");
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      sender: "ai",
      senderName: "Maagoi AI",
      text: "Hello! I am Maagoi India's AI assistant. Ask me about corporate events, MICE conferences, offsites, or click 'Transfer to Team Member' anytime.",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [visitorName, setVisitorName] = useState("");
  const [visitorPhone, setVisitorPhone] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      let id = window.localStorage.getItem(SESSION_KEY);
      if (!id) {
        id = `MG-CHAT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
        window.localStorage.setItem(SESSION_KEY, id);
      }
      setSessionId(id);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const syncSession = useCallback(async () => {
    if (!sessionId) return;
    try {
      const res = await fetch(`/api/chat?sessionId=${encodeURIComponent(sessionId)}`);
      if (!res.ok) return;
      const data = await res.json();
      if (data.session) {
        setStatus(data.session.status || "ai_handling");
        if (Array.isArray(data.session.messages) && data.session.messages.length > 0) {
          setMessages(data.session.messages);
        }
      }
    } catch {
      // ignore transient errors
    }
  }, [sessionId]);

  useEffect(() => {
    if (!open || !sessionId) return;
    const init = setTimeout(() => {
      void syncSession();
    }, 0);
    const timer = setInterval(syncSession, 4000);
    return () => {
      clearTimeout(init);
      clearInterval(timer);
    };
  }, [open, sessionId, syncSession]);

  async function sendChat(action: "message" | "handoff") {
    if (!sessionId || sending) return;
    if (action === "message" && !input.trim()) return;

    setSending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          action,
          message: action === "message" ? input.trim() : undefined,
          visitorName: visitorName.trim() || undefined,
          visitorPhone: visitorPhone.trim() || undefined,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (action === "message") setInput("");
        if (data.status) setStatus(data.status);
        if (Array.isArray(data.messages)) setMessages(data.messages);
      }
    } finally {
      setSending(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendChat("message");
  }

  return (
    <div className="fixed bottom-20 left-4 z-40 md:bottom-6 md:left-6">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Maagoi AI & Team Chat"
          className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-3 text-xs font-semibold text-white shadow-xl ring-1 ring-white/15 transition-transform hover:scale-[1.02] hover:bg-navy-800"
        >
          <MessageSquare className="h-4 w-4 text-gold-400" aria-hidden="true" />
          <span>Chat with Maagoi AI</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="Maagoi AI and Team Chat"
          className="flex h-[460px] w-[340px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-lg border border-ivory-300 bg-white shadow-2xl sm:w-[370px]"
        >
          <div className="flex items-center justify-between bg-navy-900 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <div>
                <div className="text-xs font-bold">Maagoi Concierge</div>
                <div className="text-[11px] text-ivory-200/80">
                  {status === "human_active"
                    ? "Connected to Team Specialist"
                    : status === "human_requested"
                      ? "Transferring to Team..."
                      : "RAG AI Assistant"}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded p-1 text-ivory-200 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5 border-b border-ivory-200 bg-ivory-100 px-3 py-2">
            <input
              type="text"
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
              placeholder="Your name (optional)"
              className="rounded border border-ivory-300 bg-white px-2 py-1 text-[11px] text-navy-900 focus:border-navy-900 focus:outline-none"
            />
            <input
              type="tel"
              value={visitorPhone}
              onChange={(e) => setVisitorPhone(e.target.value)}
              placeholder="Phone / WhatsApp"
              className="rounded border border-ivory-300 bg-white px-2 py-1 text-[11px] text-navy-900 focus:border-navy-900 focus:outline-none"
            />
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto p-3">
            {messages.map((m, idx) => {
              const isVisitor = m.sender === "visitor";
              return (
                <div
                  key={`${m.timestamp}-${idx}`}
                  className={`flex flex-col ${isVisitor ? "items-end" : "items-start"}`}
                >
                  <span className="mb-0.5 text-[10px] font-semibold text-ink-400">
                    {m.senderName}
                  </span>
                  <div
                    className={`max-w-[85%] rounded-lg px-3 py-2 text-xs leading-relaxed ${
                      isVisitor
                        ? "bg-navy-900 text-white"
                        : m.sender === "agent"
                          ? "bg-gold-500 text-white"
                          : "bg-ivory-100 text-navy-900 border border-ivory-300"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-ivory-200 bg-ivory-50 p-2.5">
            {status === "ai_handling" && (
              <button
                type="button"
                onClick={() => sendChat("handoff")}
                disabled={sending}
                className="mb-2 flex w-full items-center justify-center gap-1.5 rounded border border-gold-500/40 bg-gold-500/10 py-1.5 text-[11px] font-semibold text-gold-600 hover:bg-gold-500/20"
              >
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Transfer to Team Member</span>
              </button>
            )}
            <form onSubmit={handleSubmit} className="flex gap-1.5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about events, MICE, pricing..."
                className="min-h-[38px] flex-1 rounded border border-ivory-300 bg-white px-2.5 text-xs text-navy-900 focus:border-navy-900 focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                aria-label="Send message"
                className="inline-flex min-h-[38px] items-center justify-center rounded bg-gold-500 px-3 text-white hover:bg-gold-600 disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
