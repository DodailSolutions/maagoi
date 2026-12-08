"use client";

import { useCallback, useEffect, useState, FormEvent } from "react";
import Link from "next/link";
import { Lock, LogOut, MessageSquare, Send, Shield, Users, Sparkles } from "lucide-react";

interface TeamUser {
  id: string | number;
  name?: string;
  email: string;
  role?: string;
}

interface TeamMsg {
  id: string | number;
  channel: string;
  senderName: string;
  senderEmail?: string;
  recipientEmail?: string;
  enquiryRef?: string;
  message: string;
  createdAt: string;
}

interface CustomerSession {
  id: string | number;
  sessionId: string;
  visitorName: string;
  visitorPhone?: string;
  status: string;
  assignedTo?: string;
  messages?: { sender: string; senderName: string; text: string; timestamp: string }[];
}

const CHANNELS = [
  { id: "general", label: "#general" },
  { id: "sales-leads", label: "#sales-leads" },
  { id: "events-ops", label: "#events-ops" },
  { id: "direct", label: "Direct Messages (Private)" },
];

export default function TeamPortalPage() {
  const [user, setUser] = useState<TeamUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [viewMode, setViewMode] = useState<"channels" | "handoffs">("channels");
  const [channel, setChannel] = useState("general");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [messages, setMessages] = useState<TeamMsg[]>([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  const [sessions, setSessions] = useState<CustomerSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>("");
  const [replyText, setReplyText] = useState("");

  const fetchMe = useCallback(async () => {
    try {
      const res = await fetch("/api/users/me", { credentials: "include" });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user || null);
      } else {
        setUser(null);
      }
    } finally {
      setCheckingAuth(false);
    }
  }, []);

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  const loadData = useCallback(async () => {
    if (!user) return;
    try {
      const [msgRes, chatRes] = await Promise.all([
        fetch(
          `/api/team-messages?where[channel][equals]=${encodeURIComponent(channel)}&sort=-createdAt&limit=40`,
          { credentials: "include" }
        ),
        fetch("/api/chat", { credentials: "include" }),
      ]);
      if (msgRes.ok) {
        const mData = await msgRes.json();
        if (Array.isArray(mData.docs)) setMessages([...mData.docs].reverse());
      }
      if (chatRes.ok) {
        const cData = await chatRes.json();
        if (Array.isArray(cData.docs)) {
          setSessions(cData.docs);
          if (!activeSessionId && cData.docs.length > 0) {
            setActiveSessionId(cData.docs[0].sessionId);
          }
        }
      }
    } catch {
      // ignore transient errors
    }
  }, [user, channel, activeSessionId]);

  useEffect(() => {
    if (!user) return;
    const init = setTimeout(() => {
      void loadData();
    }, 0);
    const timer = setInterval(loadData, 4000);
    return () => {
      clearTimeout(init);
      clearInterval(timer);
    };
  }, [user, loadData]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.errors?.[0]?.message || "Invalid email or password.");
        return;
      }
      setUser(data.user);
    } catch {
      setLoginError("Unable to reach authentication server.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/users/logout", { method: "POST", credentials: "include" });
    setUser(null);
    setMessages([]);
    setSessions([]);
  }

  async function handleSendChannel(e: FormEvent) {
    e.preventDefault();
    if (!user || !text.trim() || sending) return;
    if (channel === "direct" && !recipientEmail.trim()) return;

    setSending(true);
    try {
      const res = await fetch("/api/team-messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          channel,
          senderName: user.name || user.email,
          senderEmail: user.email,
          recipientEmail: channel === "direct" ? recipientEmail.trim() : undefined,
          message: text.trim(),
        }),
      });
      if (res.ok) {
        setText("");
        await loadData();
      }
    } finally {
      setSending(false);
    }
  }

  async function handleReplyHandoff(e: FormEvent) {
    e.preventDefault();
    if (!user || !activeSessionId || !replyText.trim() || sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          sessionId: activeSessionId,
          agentName: user.name || user.email,
          text: replyText.trim(),
          status: "human_active",
        }),
      });
      if (res.ok) {
        setReplyText("");
        await loadData();
      }
    } finally {
      setSending(false);
    }
  }

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory-100 text-sm text-ink-600">
        Loading Maagoi Team Portal...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950 px-4 py-12">
        <div className="w-full max-w-md rounded-xl border border-white/10 bg-white p-8 shadow-2xl">
          <div className="flex items-center gap-2.5 text-navy-900">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-white">
              <Lock className="h-5 w-5 text-gold-400" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-heading text-xl font-bold">Maagoi Team Login</h1>
              <p className="text-xs text-ink-600">Internal Chat &amp; Live Customer Handoffs</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="team-email" className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
                Work Email
              </label>
              <input
                id="team-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@maagoi.com"
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-ivory-300 bg-ivory-50 px-3.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="team-password" className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
                Password
              </label>
              <input
                id="team-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-ivory-300 bg-ivory-50 px-3.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
              />
            </div>

            {loginError && (
              <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="min-h-[46px] w-full rounded-md bg-gold-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-gold-600 disabled:opacity-60"
            >
              {loggingIn ? "Signing in..." : "Sign In to Team Chat"}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-ivory-200 pt-4 text-xs text-ink-600">
            <Link href="/" className="hover:text-navy-900">
              ← Back to Maagoi.com
            </Link>
            <Link href="/admin" className="font-semibold text-navy-900 hover:underline">
              Admin CMS ↗
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const role = user.role || "editor";
  const canViewHandoffs = role === "admin" || role === "crm_manager";
  const activeSession = sessions.find((s) => s.sessionId === activeSessionId);
  const pendingHandoffsCount = sessions.filter((s) => s.status === "human_requested").length;

  return (
    <div className="flex min-h-screen flex-col bg-ivory-100">
      <header className="flex flex-wrap items-center justify-between gap-3 bg-navy-950 px-6 py-3.5 text-white shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-gold-500 text-sm font-bold">
            M
          </span>
          <div>
            <div className="font-heading text-sm font-bold">Maagoi Internal Team Portal</div>
            <div className="text-[11px] text-ivory-200/75">
              Signed in as {user.name || user.email} ({user.email})
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-400">
            <Shield className="h-3 w-3" aria-hidden="true" />
            {role.replace("_", " ")}
          </span>
          <Link
            href="/admin"
            className="rounded-md bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
          >
            CMS Dashboard
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 p-4 md:flex-row md:p-6">
        <aside className="w-full shrink-0 rounded-xl border border-ivory-300 bg-white p-4 md:w-64">
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => setViewMode("channels")}
              className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-xs font-semibold ${
                viewMode === "channels" ? "bg-navy-900 text-white" : "text-navy-900 hover:bg-ivory-100"
              }`}
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Team Channels &amp; DMs</span>
            </button>
            {canViewHandoffs && (
              <button
                type="button"
                onClick={() => setViewMode("handoffs")}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs font-semibold ${
                  viewMode === "handoffs" ? "bg-navy-900 text-white" : "text-navy-900 hover:bg-ivory-100"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span>Customer Handoffs</span>
                </span>
                {pendingHandoffsCount > 0 && (
                  <span className="rounded-full bg-gold-500 px-2 py-0.5 text-[10px] font-bold text-white">
                    {pendingHandoffsCount}
                  </span>
                )}
              </button>
            )}
          </div>

          {viewMode === "channels" ? (
            <div className="mt-5 border-t border-ivory-200 pt-4">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-ink-400">
                Channels
              </p>
              <div className="space-y-1">
                {CHANNELS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setChannel(c.id)}
                    className={`block w-full rounded-md px-3 py-2 text-left text-xs font-medium ${
                      channel === c.id
                        ? "bg-gold-500/15 font-semibold text-gold-600"
                        : "text-ink-600 hover:bg-ivory-100"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-5 border-t border-ivory-200 pt-4">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-ink-400">
                Website Visitor Chats
              </p>
              <div className="space-y-1.5">
                {sessions.length === 0 ? (
                  <p className="text-xs text-ink-400">No customer chats yet.</p>
                ) : (
                  sessions.map((s) => (
                    <button
                      key={s.sessionId}
                      type="button"
                      onClick={() => setActiveSessionId(s.sessionId)}
                      className={`block w-full rounded-md border p-2.5 text-left text-xs ${
                        activeSessionId === s.sessionId
                          ? "border-navy-900 bg-ivory-100"
                          : "border-ivory-200 hover:bg-ivory-50"
                      }`}
                    >
                      <div className="font-semibold text-navy-900">{s.visitorName}</div>
                      <div className="mt-0.5 text-[11px] text-ink-400">{s.sessionId}</div>
                      <span className="mt-1 inline-block rounded bg-gold-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-gold-600">
                        {s.status.replace("_", " ")}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </aside>

        <main className="flex flex-1 flex-col overflow-hidden rounded-xl border border-ivory-300 bg-white">
          {viewMode === "channels" ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ivory-200 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-navy-900" aria-hidden="true" />
                  <h2 className="font-heading text-sm font-bold text-navy-900">
                    {CHANNELS.find((c) => c.id === channel)?.label}
                  </h2>
                </div>
                {channel === "direct" && (
                  <input
                    type="email"
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    placeholder="Colleague email (e.g. editor@maagoi.com)"
                    className="w-64 rounded-md border border-ivory-300 px-3 py-1.5 text-xs text-navy-900 focus:border-navy-900 focus:outline-none"
                  />
                )}
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-5">
                {messages.length === 0 ? (
                  <p className="text-xs text-ink-400">
                    No messages yet in this channel. Start collaborating with your team below.
                  </p>
                ) : (
                  messages.map((m) => (
                    <div key={String(m.id)} className="rounded-lg bg-ivory-100 px-4 py-2.5">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-bold text-navy-900">{m.senderName}</span>
                        {m.recipientEmail && (
                          <span className="text-[11px] text-ink-400">→ {m.recipientEmail}</span>
                        )}
                        {m.enquiryRef && (
                          <span className="rounded bg-gold-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-gold-600">
                            {m.enquiryRef}
                          </span>
                        )}
                        <span className="ml-auto text-[11px] text-ink-400">
                          {new Date(m.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-ink-900">{m.message}</p>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleSendChannel} className="flex gap-2 border-t border-ivory-200 p-4">
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={`Message ${CHANNELS.find((c) => c.id === channel)?.label}...`}
                  className="min-h-[42px] flex-1 rounded-md border border-ivory-300 px-3.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={sending || !text.trim() || (channel === "direct" && !recipientEmail.trim())}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-gold-500 px-4 text-xs font-semibold text-white hover:bg-gold-600 disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send</span>
                </button>
              </form>
            </>
          ) : (
            <>
              <div className="border-b border-ivory-200 px-5 py-3.5">
                <h2 className="font-heading text-sm font-bold text-navy-900">
                  {activeSession
                    ? `${activeSession.visitorName} (${activeSession.sessionId})`
                    : "Select a Customer Chat Session"}
                </h2>
                {activeSession?.visitorPhone && (
                  <p className="text-xs text-ink-600">Phone: {activeSession.visitorPhone}</p>
                )}
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-5">
                {!activeSession ? (
                  <p className="text-xs text-ink-400">No active customer handoff selected.</p>
                ) : (
                  (activeSession.messages || []).map((m, i) => (
                    <div
                      key={`${m.timestamp}-${i}`}
                      className={`flex flex-col ${m.sender === "agent" ? "items-end" : "items-start"}`}
                    >
                      <span className="mb-0.5 text-[11px] font-semibold text-ink-400">
                        {m.senderName}
                      </span>
                      <div
                        className={`max-w-[75%] rounded-lg px-3.5 py-2 text-sm ${
                          m.sender === "agent"
                            ? "bg-gold-500 text-white"
                            : m.sender === "ai"
                              ? "border border-ivory-300 bg-ivory-100 text-navy-900"
                              : "bg-navy-900 text-white"
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {activeSession && (
                <form onSubmit={handleReplyHandoff} className="flex gap-2 border-t border-ivory-200 p-4">
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder={`Reply to ${activeSession.visitorName}...`}
                    className="min-h-[42px] flex-1 rounded-md border border-ivory-300 px-3.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={sending || !replyText.trim()}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-gold-500 px-4 text-xs font-semibold text-white hover:bg-gold-600 disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reply to Visitor</span>
                  </button>
                </form>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
