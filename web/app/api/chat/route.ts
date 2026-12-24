/**
 * POST /api/chat
 * Request:  { conversation_id: string, message: string, history?: { role, content }[] }
 * Response: { reply: string, sources: string[] }   or   { error: string } with a 4xx/5xx status
 *
 * Steps: check the input → find handbook sections → ask the model → return its reply.
 */
import { buildUserMessage, redactSensitive, SYSTEM_PROMPT, toPlainText } from "@/lib/rag/prompt";
import { findRelevantSections } from "@/lib/rag/retrieve";
import { chat, type ChatMessage } from "@/lib/server/openrouter";

const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY_TURNS = 10;
const MAX_HISTORY_TEXT = 2_000;

type HistoryTurn = { role: "user" | "assistant"; content: string };

function isHistoryTurn(value: unknown): value is HistoryTurn {
  const turn = value as HistoryTurn;
  return (
    (turn?.role === "user" || turn?.role === "assistant") &&
    typeof turn.content === "string" &&
    turn.content.length <= MAX_HISTORY_TEXT
  );
}

function errorResponse(status: number, error: string) {
  return Response.json({ error }, { status });
}

export async function POST(request: Request) {
  // 1. Check the input. Never trust what the browser sends.
  let body: { message?: unknown; history?: unknown };
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, "Request body must be JSON.");
  }
  const rawMessage = typeof body.message === "string" ? body.message.trim() : "";
  if (!rawMessage || rawMessage.length > MAX_MESSAGE_LENGTH) {
    return errorResponse(400, `message must be 1 to ${MAX_MESSAGE_LENGTH} characters.`);
  }
  // Personal details are masked here, so they never reach the AI provider.
  const message = redactSensitive(rawMessage);
  const history = (Array.isArray(body.history) ? body.history : [])
    .filter(isHistoryTurn)
    .slice(-MAX_HISTORY_TURNS)
    .map((turn) => ({ role: turn.role, content: redactSensitive(turn.content) }));

  if (!process.env.OPENROUTER_API_KEY) {
    return errorResponse(500, "The assistant is not configured: OPENROUTER_API_KEY is missing.");
  }

  try {
    // 2. Retrieve. Include the previous question so follow-ups like "and for two-wheelers?" still match.
    const previousQuestion = history.findLast((turn) => turn.role === "user")?.content ?? "";
    const sections = await findRelevantSections(`${previousQuestion}\n${message}`.trim());

    // 3. Generate: rules + earlier turns + the new message with its handbook sections.
    const messages: ChatMessage[] = [
      { role: "system", content: SYSTEM_PROMPT },
      ...history,
      { role: "user", content: buildUserMessage(message, sections) },
    ];
    const reply = toPlainText(await chat(messages));

    return Response.json({ reply, sources: sections.map((s) => s.title) });
  } catch (error) {
    // LAB-NOTE: log the real error on the server; tell the browser only that it failed.
    console.error("[api/chat]", error);
    return errorResponse(502, "The assistant could not answer right now.");
  }
}
