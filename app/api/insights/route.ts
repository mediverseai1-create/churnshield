import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { healthScore, riskLevel, type Account } from "@/lib/health";

const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "AI analysis is temporarily unavailable" }, { status: 503 });

  const body = await request.json().catch(() => null);
  const id = typeof body?.accountId === "string" ? body.accountId : "";
  // RLS guarantees users can only read their own accounts.
  const { data } = await supabase.from("accounts").select("*").eq("id", id).maybeSingle();
  if (!data) return NextResponse.json({ error: "Account not found" }, { status: 404 });
  const a = data as Account;
  const score = healthScore(a);
  const facts = {
    name: a.name, health_score: score, risk_level: riskLevel(score), arr_usd: Number(a.arr), renewal_date: a.renewal_date,
    logins_last_30_days: a.logins_30d, open_support_tickets: a.open_tickets, seats_used: a.seats_used, seats_purchased: a.seats_total,
  };
  const prompt = `You are a customer-success analyst. Using ONLY the facts below, explain this account's retention risk and suggest next steps. Do not invent numbers, events or contacts; the health score and risk level are already computed and must be treated as given. If data is thin, say so.\n\nFacts: ${JSON.stringify(facts)}`;

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      signal: AbortSignal.timeout(30000),
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              summary: { type: "STRING" },
              risk_factors: { type: "ARRAY", items: { type: "STRING" } },
              recommended_actions: { type: "ARRAY", items: { type: "STRING" } },
            },
            required: ["summary", "risk_factors", "recommended_actions"],
          },
        },
      }),
    });
    if (!res.ok) return NextResponse.json({ error: `AI service error (${res.status})` }, { status: 502 });
    const json = await res.json();
    const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    const insight = JSON.parse(text);
    return NextResponse.json({ insight, score, risk: riskLevel(score) });
  } catch {
    return NextResponse.json({ error: "AI request failed. Try again." }, { status: 502 });
  }
}
