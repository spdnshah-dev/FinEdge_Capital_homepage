/**
 * Builds the search index for the FinEdge Assistant.
 *
 * 1. Reads content/handbook.md.
 * 2. Splits it into chunks, one per "##" section (or one per "#" section that has none).
 * 3. Asks OpenRouter for an embedding (a list of numbers) for every chunk.
 * 4. Writes lib/rag/handbook-index.json, which the /api/chat route loads.
 *
 * Run it again whenever the handbook changes:  npm run index
 * Needs OPENROUTER_API_KEY in the environment (or in .env.local).
 */
import { readFileSync, writeFileSync } from "node:fs";

// qwen3-embedding-8b found the right section in the top 3 for 20 of 20 test questions
// (English, Hindi and Hinglish). 1024 dimensions keeps the index file small.
const EMBED_MODEL = process.env.OPENROUTER_EMBED_MODEL || "qwen/qwen3-embedding-8b";
const DIMENSIONS = 1024;
const API_KEY = process.env.OPENROUTER_API_KEY;

export function chunkHandbook(markdown) {
  const chunks = [];
  // Split into top-level "# " parts. The first part is the document title.
  const parts = markdown.split(/^# /m).slice(1);

  for (const part of parts) {
    const [titleLine, ...rest] = part.split("\n");
    const body = rest.join("\n");
    const title = titleLine.trim();
    const meta = body.match(/\*\*Policy ID:\*\*\s*([A-Z0-9-]+)(?:\s*·\s*\*\*Version:\*\*\s*([\d.]+))?(?:\s*·\s*\*\*Effective from:\*\*\s*([^·\n]+))?/);
    const policyId = meta?.[1] ?? "FEC-POL-HANDBOOK";
    const header = meta
      ? `${title} (Policy ID ${policyId}${meta[2] ? `, version ${meta[2]}` : ""}${meta[3] ? `, effective from ${meta[3].trim()}` : ""})`
      : title;

    const sections = body.split(/^## /m);
    const intro = sections[0].replace(/\*\*Policy ID:\*\*.*\n/, "").trim();

    if (sections.length === 1) {
      addChunk(chunks, policyId, header, "", intro);
      continue;
    }
    // Text before the first "##" (for example the "replaces the 2024 version" note) is kept with the first section.
    sections.slice(1).forEach((section, i) => {
      const [heading, ...lines] = section.split("\n");
      const text = (i === 0 && intro ? intro + "\n\n" : "") + lines.join("\n").trim();
      addChunk(chunks, policyId, header, heading.trim(), text);
    });
  }
  return chunks;
}

function addChunk(chunks, policyId, header, heading, text) {
  const cleaned = text.replace(/\n---\s*$/, "").trim();
  if (!cleaned) return;
  chunks.push({
    id: `${policyId}#${chunks.length}`,
    policyId,
    title: heading ? `${header} > ${heading}` : header,
    text: cleaned,
  });
}

export async function embed(texts, model = EMBED_MODEL, dimensions = DIMENSIONS) {
  const response = await fetch("https://openrouter.ai/api/v1/embeddings", {
    method: "POST",
    headers: { Authorization: `Bearer ${API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model, input: texts, dimensions }),
  });
  if (!response.ok) throw new Error(`Embeddings failed: ${response.status} ${await response.text()}`);
  const data = await response.json();
  return data.data.sort((a, b) => a.index - b.index).map((d) => d.embedding);
}

async function main() {
  if (!API_KEY) throw new Error("Set OPENROUTER_API_KEY first.");
  const chunks = chunkHandbook(readFileSync("content/handbook.md", "utf8"));
  const vectors = await embed(chunks.map((c) => `${c.title}\n\n${c.text}`));
  const index = {
    model: EMBED_MODEL,
    dimensions: DIMENSIONS,
    createdAt: new Date().toISOString(),
    chunks: chunks.map((c, i) => ({ ...c, embedding: vectors[i].map((x) => Number(x.toFixed(5))) })),
  };
  writeFileSync("lib/rag/handbook-index.json", JSON.stringify(index));
  console.log(`Indexed ${chunks.length} chunks with ${EMBED_MODEL} (${vectors[0].length} dimensions).`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
