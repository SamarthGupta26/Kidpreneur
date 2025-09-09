import { NextRequest, NextResponse } from "next/server";

type Idea = {
  id: string;
  title: string;
  problem: string;
  solution: string;
  category: string;
  studentName?: string;
  school?: string;
  createdAt: string;
};

// Optional: Supabase integration via environment variables
// SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_TABLE=ideas
async function upsertIdeaWithSupabase(idea: Idea) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  const table = process.env.SUPABASE_TABLE || "ideas";
  if (!url || !key) return null;
  const res = await fetch(`${url}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: "return=representation",
    },
    body: JSON.stringify([idea]),
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Supabase insert failed");
  return res.json();
}

export async function GET() {
  // For simplicity, serve a 204 No Content; client will use localStorage seed
  return new NextResponse(null, { status: 204 });
}

export async function POST(req: NextRequest) {
  try {
    const idea = (await req.json()) as Idea;
    if (!idea?.id || !idea.title || !idea.problem || !idea.solution || !idea.category) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    try {
      await upsertIdeaWithSupabase(idea);
    } catch (e) {
      // If Supabase isn't configured or fails, we still accept for localStorage
    }
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (e) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}


