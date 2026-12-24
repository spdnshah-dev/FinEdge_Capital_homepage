/**
 * Server-only helpers for OpenRouter (https://openrouter.ai).
 * Import these only from server code such as app/api/chat/route.ts:
 * they read OPENROUTER_API_KEY, which must never reach the browser.
 */

const BASE_URL = "https://openrouter.ai/api/v1";
const CHAT_MODEL = process.env.OPENROUTER_CHAT_MODEL || "nvidia/nemotron-3-ultra-550b-a55b";
const TIMEOUT_MS = 18_000; // a little under the widget's 20-second limit

export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

function headers() {
  return {
    Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
    "Content-Type": "application/json",
    "X-Title": "FinEdge Assistant (training)",
  };
}

/** Turns text into a vector. Must use the same model and size as the index. */
export async function embed(text: string, model: string, dimensions: number): Promise<number[]> {
  const response = await fetch(`${BASE_URL}/embeddings`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ model, input: [text], dimensions }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`OpenRouter embeddings returned ${response.status}`);
  const data = await response.json();
  return data.data[0].embedding;
}

/** Sends the conversation to the chat model and returns its reply text. */
export async function chat(messages: ChatMessage[]): Promise<string> {
  // LAB-NOTE: the only call to the language model.
  const response = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({
      model: CHAT_MODEL,
      messages,
      temperature: 0.2, // low = more consistent, policy-faithful answers
      max_tokens: 700,
      reasoning: { effort: "low", exclude: true }, // think briefly, and don't send the thinking back
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`OpenRouter chat returned ${response.status}: ${await response.text()}`);
  const data = await response.json();
  const reply = data.choices?.[0]?.message?.content;
  if (typeof reply !== "string" || !reply.trim()) throw new Error("OpenRouter returned an empty reply");
  return reply;
}
