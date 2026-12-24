/**
 * Retrieval: finds the handbook sections most similar to a question.
 * The sections and their vectors were made by scripts/build-index.mjs (npm run index).
 */
import { embed } from "@/lib/server/openrouter";
import index from "./handbook-index.json";

export type Section = { id: string; policyId: string; title: string; text: string };

// Qwen3 embeddings work best when the question carries a short task description.
const QUERY_INSTRUCTION =
  "Instruct: Given a borrower's question to a lender, retrieve the loan policy section that answers it\nQuery: ";

function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let lengthA = 0;
  let lengthB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    lengthA += a[i] * a[i];
    lengthB += b[i] * b[i];
  }
  return dot / Math.sqrt(lengthA * lengthB);
}

export async function findRelevantSections(question: string, count = 5): Promise<Section[]> {
  // LAB-NOTE: embed the question, score every handbook section, keep the closest few.
  const questionVector = await embed(QUERY_INSTRUCTION + question, index.model, index.dimensions);
  return index.chunks
    .map((chunk) => ({ chunk, score: cosineSimilarity(questionVector, chunk.embedding) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map(({ chunk }) => ({ id: chunk.id, policyId: chunk.policyId, title: chunk.title, text: chunk.text }));
}
