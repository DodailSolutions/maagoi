import { NextResponse } from "next/server";
import { getPayloadClient } from "@/lib/payload";
import { generateRagReply } from "@/lib/rag";

interface ChatMessageItem {
  sender: "visitor" | "ai" | "agent";
  senderName: string;
  text: string;
  timestamp: string;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("sessionId");
  const payload = await getPayloadClient();
  if (!payload) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  if (!sessionId) {
    // Only authenticated Admin or CRM Manager users can list all customer chat sessions
    const { user } = await payload.auth({ headers: request.headers });
    const role = (user as { role?: string } | null)?.role;
    if (!user || (role !== "admin" && role !== "crm_manager")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const res = await payload.find({
      collection: "chat-sessions",
      sort: "-updatedAt",
      limit: 30,
    });
    return NextResponse.json({ docs: res.docs });
  }

  const found = await payload.find({
    collection: "chat-sessions",
    where: { sessionId: { equals: sessionId } },
    limit: 1,
  });

  if (found.docs.length === 0) {
    return NextResponse.json({ session: null });
  }

  return NextResponse.json({ session: found.docs[0] });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      sessionId?: string;
      message?: string;
      visitorName?: string;
      visitorPhone?: string;
      visitorEmail?: string;
      action?: "message" | "handoff";
    };

    const sessionId = (body.sessionId || "").trim();
    const text = (body.message || "").trim();
    const action = body.action || "message";

    if (!sessionId || (!text && action !== "handoff")) {
      return NextResponse.json({ error: "sessionId and message are required." }, { status: 400 });
    }

    const payload = await getPayloadClient();
    if (!payload) {
      const rag = await generateRagReply(text || "Maagoi services");
      return NextResponse.json({
        status: "ai_handling",
        messages: [
          {
            sender: "ai",
            senderName: "Maagoi AI",
            text: rag.reply,
            timestamp: new Date().toISOString(),
          },
        ],
      });
    }

    const existing = await payload.find({
      collection: "chat-sessions",
      where: { sessionId: { equals: sessionId } },
      limit: 1,
    });

    const now = new Date().toISOString();
    let doc = existing.docs[0];
    const currentMessages: ChatMessageItem[] = Array.isArray(doc?.messages)
      ? (doc.messages as ChatMessageItem[])
      : [];

    if (text) {
      currentMessages.push({
        sender: "visitor",
        senderName: body.visitorName || (doc?.visitorName as string) || "Website Visitor",
        text,
        timestamp: now,
      });
    }

    let nextStatus = (doc?.status as string) || "ai_handling";
    let suggestsHandoff = false;

    if (action === "handoff") {
      nextStatus = "human_requested";
      currentMessages.push({
        sender: "ai",
        senderName: "Maagoi AI",
        text: "I have transferred your conversation to our Hyderabad corporate team. An event specialist will reply right here shortly.",
        timestamp: new Date().toISOString(),
      });

      await payload.create({
        collection: "team-messages",
        data: {
          channel: "sales-leads",
          senderName: "Maagoi RAG Handoff",
          enquiryRef: sessionId,
          message: `Live customer handoff requested by ${body.visitorName || doc?.visitorName || "Website Visitor"}${body.visitorPhone ? ` (${body.visitorPhone})` : ""}. Open "Customer Handoffs" in /team to reply.`,
        },
      });
    } else if (nextStatus === "ai_handling") {
      const rag = await generateRagReply(
        text,
        currentMessages.map((m) => ({ sender: m.senderName, text: m.text }))
      );
      suggestsHandoff = rag.suggestsHandoff;
      currentMessages.push({
        sender: "ai",
        senderName: "Maagoi AI",
        text: rag.reply,
        timestamp: new Date().toISOString(),
      });
    } else {
      // Forward visitor message to internal team chat when human is requested/active
      await payload.create({
        collection: "team-messages",
        data: {
          channel: "sales-leads",
          senderName: body.visitorName || (doc?.visitorName as string) || "Website Visitor",
          enquiryRef: sessionId,
          message: text,
        },
      });
    }

    if (!doc) {
      doc = await payload.create({
        collection: "chat-sessions",
        data: {
          sessionId,
          visitorName: body.visitorName || "Website Visitor",
          visitorPhone: body.visitorPhone || undefined,
          visitorEmail: body.visitorEmail || undefined,
          status: nextStatus as "ai_handling" | "human_requested" | "human_active" | "resolved",
          messages: currentMessages,
        },
      });
    } else {
      doc = await payload.update({
        collection: "chat-sessions",
        id: doc.id,
        data: {
          ...(body.visitorName ? { visitorName: body.visitorName } : {}),
          ...(body.visitorPhone ? { visitorPhone: body.visitorPhone } : {}),
          ...(body.visitorEmail ? { visitorEmail: body.visitorEmail } : {}),
          status: nextStatus as "ai_handling" | "human_requested" | "human_active" | "resolved",
          messages: currentMessages,
        },
      });
    }

    return NextResponse.json({
      ok: true,
      sessionId,
      status: nextStatus,
      suggestsHandoff,
      messages: currentMessages,
    });
  } catch {
    return NextResponse.json({ error: "Chat request failed" }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  try {
    const payload = await getPayloadClient();
    if (!payload) {
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }

    const { user } = await payload.auth({ headers: request.headers });
    const role = (user as { role?: string } | null)?.role;
    if (!user || (role !== "admin" && role !== "crm_manager")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as {
      sessionId?: string;
      agentName?: string;
      text?: string;
      status?: "human_active" | "resolved";
    };

    if (!body.sessionId || !body.text?.trim()) {
      return NextResponse.json({ error: "sessionId and text are required." }, { status: 400 });
    }

    const existing = await payload.find({
      collection: "chat-sessions",
      where: { sessionId: { equals: body.sessionId } },
      limit: 1,
    });
    if (!existing.docs.length) {
      return NextResponse.json({ error: "Chat session not found" }, { status: 404 });
    }

    const doc = existing.docs[0];
    const currentMessages: ChatMessageItem[] = Array.isArray(doc.messages)
      ? (doc.messages as ChatMessageItem[])
      : [];

    currentMessages.push({
      sender: "agent",
      senderName: body.agentName || "Maagoi Team",
      text: body.text.trim(),
      timestamp: new Date().toISOString(),
    });

    const updated = await payload.update({
      collection: "chat-sessions",
      id: doc.id,
      data: {
        status: body.status || "human_active",
        assignedTo: body.agentName || "Maagoi Team",
        messages: currentMessages,
      },
    });

    return NextResponse.json({ ok: true, session: updated });
  } catch {
    return NextResponse.json({ error: "Failed to send agent reply" }, { status: 400 });
  }
}
