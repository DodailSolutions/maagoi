import { NextResponse } from "next/server";
import { getPayloadClient } from "@/lib/payload";
import { seedPayloadData } from "@/lib/seed";

export async function POST(request: Request) {
  const seedSecret = process.env.SEED_SECRET;
  if (process.env.NODE_ENV === "production" && !seedSecret) {
    return NextResponse.json({ error: "Seeding disabled in production." }, { status: 403 });
  }

  if (seedSecret) {
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${seedSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const payload = await getPayloadClient();
  if (!payload) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured or PostgreSQL is unreachable." },
      { status: 503 }
    );
  }

  const summary = await seedPayloadData(payload);
  return NextResponse.json({ ok: true, summary });
}

export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }
  return POST(request);
}
