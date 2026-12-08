"use client";

import { useCallback, useEffect, useState, FormEvent } from "react";

interface ChatMessage {
  id: string | number;
  channel: string;
  senderName: string;
  senderEmail?: string;
  enquiryRef?: string;
  message: string;
  createdAt: string;
}

const CHANNELS = [
  { id: "general", label: "#general" },
  { id: "sales-leads", label: "#sales-leads" },
  { id: "events-ops", label: "#events-ops" },
];

export function TeamChatWidget({ currentUserName, currentUserEmail }: { currentUserName: string; currentUserEmail: string }) {
  const [channel, setChannel] = useState("general");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [text, setText] = useState("");
  const [enquiryRef, setEnquiryRef] = useState("");
  const [sending, setSending] = useState(false);

  const loadMessages = useCallback(async () => {
    try {
      const res = await fetch(
        `/api/team-messages?where[channel][equals]=${encodeURIComponent(channel)}&sort=-createdAt&limit=25`,
        { credentials: "include" }
      );
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.docs)) {
        setMessages([...data.docs].reverse());
      }
    } catch {
      // ignore transient polling errors
    }
  }, [channel]);

  useEffect(() => {
    const init = setTimeout(() => {
      void loadMessages();
    }, 0);
    const timer = setInterval(loadMessages, 5000);
    return () => {
      clearTimeout(init);
      clearInterval(timer);
    };
  }, [loadMessages]);

  async function handleSend(e: FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/team-messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          channel,
          senderName: currentUserName,
          senderEmail: currentUserEmail,
          enquiryRef: enquiryRef.trim() || undefined,
          message: trimmed,
        }),
      });
      if (res.ok) {
        setText("");
        setEnquiryRef("");
        await loadMessages();
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="maagoi-team-chat">
      <div className="maagoi-chat-header">
        <div>
          <h3 className="maagoi-chat-title">Internal Team Chat</h3>
          <p className="maagoi-chat-sub">
            Real-time team coordination without external Slack/WhatsApp APIs
          </p>
        </div>
        <div className="maagoi-chat-tabs" role="tablist" aria-label="Team chat channels">
          {CHANNELS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              role="tab"
              aria-selected={channel === ch.id}
              onClick={() => setChannel(ch.id)}
              className={`maagoi-chat-tab ${channel === ch.id ? "is-active" : ""}`}
            >
              {ch.label}
            </button>
          ))}
        </div>
      </div>

      <div className="maagoi-chat-messages">
        {messages.length === 0 ? (
          <div className="maagoi-chat-empty">
            No messages in #{channel} yet. Start the conversation below.
          </div>
        ) : (
          messages.map((m) => (
            <div key={String(m.id)} className="maagoi-chat-msg">
              <div className="maagoi-chat-meta">
                <span className="maagoi-chat-sender">{m.senderName}</span>
                {m.enquiryRef && <span className="maagoi-chat-ref">{m.enquiryRef}</span>}
                <span className="maagoi-chat-time">
                  {new Date(m.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
              <div className="maagoi-chat-body">{m.message}</div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSend} className="maagoi-chat-form">
        <input
          type="text"
          value={enquiryRef}
          onChange={(e) => setEnquiryRef(e.target.value)}
          placeholder="Ref ID (optional)"
          className="maagoi-chat-ref-input"
        />
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`Message #${channel}...`}
          className="maagoi-chat-input"
        />
        <button type="submit" disabled={sending || !text.trim()} className="maagoi-btn-primary">
          {sending ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}
