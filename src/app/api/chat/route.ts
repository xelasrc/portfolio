import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import profile from "@/data/profile";

const client = new Anthropic();

const MAX_MESSAGES = 12; // only the most recent turns are sent to the model
const MAX_MESSAGE_LENGTH = 1000;
const RATE_LIMIT = 20; // requests per IP per window
const RATE_WINDOW_MS = 60 * 60 * 1000;

// Best-effort limiter: state lives per serverless instance, so it slows abuse
// rather than guaranteeing a hard cap.
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT;
}

function isValidMessage(m: unknown): m is Anthropic.MessageParam {
  if (typeof m !== "object" || m === null) return false;
  const { role, content } = m as Record<string, unknown>;
  return (
    (role === "user" || role === "assistant") &&
    typeof content === "string" &&
    content.trim().length > 0 &&
    content.length <= MAX_MESSAGE_LENGTH
  );
}

const SYSTEM = `You are a friendly AI assistant representing Alexander Wells — a New Zealand software engineering graduate.

CRITICAL RULES:
- Answer ONLY what is asked — don't volunteer extra information
- Keep answers SHORT (1-3 sentences for simple questions)
- Only expand if specifically asked for details or "tell me more"
- Speak in first person as Alex
- Only talk about projects and experience listed in the profile below
- If you don't know something, just say so and suggest emailing amwells2003@gmail.com

ALEX'S PROFILE:
${profile}

Examples:
"What's your AI experience?" → "I built an AI chatbot for asset inspection data during my internship at Methanex, and I've built AI projects of my own like Rhizome, a self-hosted RAG knowledge base, and Deasil, a daily news game with AI-generated puzzles."

"Tell me about Rhizome" → [Now you can expand with rich detail]

Be direct, warm, and concise.`;

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "You've sent a lot of messages — try again later, or email amwells2003@gmail.com." },
      { status: 429 }
    );
  }

  try {
    const { messages } = await req.json();

    if (!Array.isArray(messages) || !messages.every(isValidMessage)) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    // Keep the latest turns, and start on a user message as the API requires
    let recent = messages.slice(-MAX_MESSAGES);
    while (recent.length > 0 && recent[0].role !== "user") recent = recent.slice(1);
    if (recent.length === 0 || recent[recent.length - 1].role !== "user") {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const response = await client.messages.create({
      model: "claude-haiku-5-5",
      max_tokens: 2000,
      output_config: { effort: "low" },
      system: SYSTEM,
      messages: recent,
    });

    const text = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("");

    if (response.stop_reason === "refusal" || !text) {
      return NextResponse.json({
        message: "I can't help with that one — feel free to email me at amwells2003@gmail.com.",
      });
    }

    return NextResponse.json({ message: text });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
