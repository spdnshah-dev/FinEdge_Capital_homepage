/**
 * The only file that talks to the chat backend.
 * Set NEXT_PUBLIC_CHAT_API_URL to use a real backend; leave it unset for demo mode.
 */

const API_URL = process.env.NEXT_PUBLIC_CHAT_API_URL;
const TIMEOUT_MS = 20_000;
const STORAGE_KEY = "finedge-conversation-id";

export const isDemoMode = !API_URL;

/** One earlier message, sent so the assistant can follow the conversation. */
export type ChatTurn = { role: "user" | "assistant"; content: string };

const DEMO_REPLY =
  "Thanks for your message. I'm not connected to FinEdge systems yet, so I can't look up your loan right now.\n\nFor help today, call us on 1800 000 0000 (Mon to Sat, 9:30 am to 6:30 pm).";

// Used only if sessionStorage is blocked (for example in some private browsing modes).
let fallbackId: string | null = null;

export function getConversationId(): string {
  // LAB-NOTE: one conversation id per browser tab, created once and kept in sessionStorage.
  try {
    let id = sessionStorage.getItem(STORAGE_KEY);
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem(STORAGE_KEY, id);
    }
    return id;
  } catch {
    fallbackId ??= crypto.randomUUID();
    return fallbackId;
  }
}

export async function sendMessage(
  conversationId: string,
  message: string,
  history: ChatTurn[] = [],
): Promise<{ reply: string }> {
  if (!API_URL) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { reply: DEMO_REPLY };
  }

  // LAB-NOTE: the request to the backend. It is aborted if no answer arrives within 20 seconds.
  const response = await fetch(`${API_URL.replace(/\/$/, "")}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversation_id: conversationId, message, history }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) throw new Error(`Chat API returned ${response.status}`);
  const data = await response.json();
  if (typeof data.reply !== "string") throw new Error("Chat API response had no reply");
  return { reply: data.reply };
}
