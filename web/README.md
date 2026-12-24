# FinEdge Capital website (training project)

FinEdge Capital is a **fictional** lender used in a training course. This folder
holds the home page and shared site shell. It is a Next.js site with one API route,
`/api/chat`, which powers the AI chat assistant.

## Run locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run lint       # ESLint
npm run build      # production build
npm start          # serve the production build
```

It deploys to Vercel as is: import the repository and set the root directory to `web`.

## Where things live

| What | Where |
| --- | --- |
| Brand colours and fonts (Tailwind theme tokens) | `app/globals.css` (`@theme` block) |
| Header, footer, logo, buttons | `components/` |
| Home page sections | `components/home/` |
| Nav links, product figures, FAQ copy | `lib/site.ts` |
| Rupee formatting (₹1,50,000) | `lib/format.ts` |
| "Coming soon" placeholder pages | `app/<page>/page.tsx` using `components/ComingSoon.tsx` |

Tokens you can use in class names: `primary`, `primary-dark`, `primary-light`,
`accent`, `accent-light`, `canvas`, `ink`, `muted`, `line` (for example
`bg-primary`, `text-ink`), plus `font-heading` and `font-sans`.

## The chat widget

`components/ChatSlot.tsx` is the single entry point, rendered once in
`app/layout.tsx`. It renders the chat widget, which is three small files:

| File | What it does |
| --- | --- |
| `components/chat/ChatWidget.tsx` | The UI: launcher button, panel, messages, suggestion chips, input |
| `components/chat/useChat.ts` | The `useChat` hook: message list, pending and error state, send and retry |
| `lib/chatApi.ts` | `sendMessage()`, the only code that talks to the backend, plus the conversation id |

Search the code for `LAB-NOTE:` to find the lines that matter most.

What it does:

- A round launcher at the bottom-right opens and closes the panel. A small amber
  dot shows until the panel is first opened.
- On screens 640px and wider the panel is a 380 × 560px card. On smaller screens it
  fills the screen.
- Enter sends, Shift+Enter adds a line. Messages are capped at 500 characters.
- Messages are shown as plain text, never as HTML.
- Message history is kept in memory only, so it is lost when the page reloads.
- If a request fails or takes longer than 20 seconds, the panel shows an error
  with a "Try again" button that resends the last message.
- Escape closes the panel and returns focus to the launcher.
- Animations are turned off for people who prefer reduced motion.

### The AI backend (`/api/chat`)

The site includes its own backend: a Next.js route at `app/api/chat/route.ts`. It
answers with **NVIDIA Nemotron 3 Ultra** through [OpenRouter](https://openrouter.ai),
using retrieval-augmented generation (RAG) over the FinEdge Policy Handbook.

How one message is answered:

1. **Check:** the route validates the message (1 to 500 characters) and up to 10
   earlier messages sent by the widget.
2. **Mask:** loan numbers, dates of birth, PAN, Aadhaar, phone numbers and customer IDs
   are replaced with placeholders such as `[loan number]`, so they never reach the AI
   provider.
3. **Retrieve:** the question is turned into a vector, compared with every handbook
   section, and the 5 closest sections are kept.
4. **Generate:** the model gets the rules (the system prompt), the conversation so far,
   and the new message with its 5 handbook sections.
5. **Reply:** the answer is cleaned to plain text and returned as `{ reply, sources }`.

| File | What it does |
| --- | --- |
| `content/handbook.md` | The source document (the "knowledge base") |
| `scripts/build-index.mjs` | Splits the handbook into 92 sections and embeds them (`npm run index`) |
| `lib/rag/handbook-index.json` | The generated index: section text plus a 1,024-number vector each |
| `lib/rag/retrieve.ts` | Embeds the question and finds the closest sections (cosine similarity) |
| `lib/rag/prompt.ts` | System prompt, the context block, privacy masking, plain-text cleanup |
| `lib/server/openrouter.ts` | The two OpenRouter calls: embeddings and chat |
| `app/api/chat/route.ts` | The endpoint the widget calls |

Models (both through OpenRouter, so one key covers both):

- Chat: `nvidia/nemotron-3-ultra-550b-a55b`, with low reasoning effort and temperature 0.2.
- Embeddings: `qwen/qwen3-embedding-8b` at 1,024 dimensions. It found the right handbook
  section in the top 3 for 20 of 20 test questions in English, Hindi and Hinglish.

The guardrails in `lib/rag/prompt.ts` come from the handbook itself. The assistant
never promises waivers or payment pauses (policy 5). It hands hardship to a human
specialist without offering relief options (policy 8). It never asks for OTPs, PINs or
full ID numbers (policies 10 and 11), and never shares loan details with third parties.
It cannot see any borrower's account, so for "How much do I owe?" it points to My Loan
and customer service.

#### Run it locally

```bash
cp .env.example .env.local   # then paste your key into OPENROUTER_API_KEY
npm run dev
```

#### Deploy on Vercel

Add these under Project Settings → Environment Variables, then redeploy:

| Name | Value |
| --- | --- |
| `OPENROUTER_API_KEY` | your OpenRouter key (keep it server-only: no `NEXT_PUBLIC_` prefix) |
| `NEXT_PUBLIC_CHAT_API_URL` | `/api` |

#### Changing the handbook

Edit `content/handbook.md`, then rebuild the index and commit the new JSON file:

```bash
npm run index
```

If you change the embedding model, rebuild the index: the question and the sections
must be embedded by the same model.

#### Request format

```http
POST /api/chat
Content-Type: application/json

{
  "conversation_id": "a-uuid",
  "message": "Is it the same for a two-wheeler loan?",
  "history": [
    { "role": "user", "content": "What is the late payment fee?" },
    { "role": "assistant", "content": "The late payment fee is a flat ₹500..." }
  ]
}
```

Response: `{ "reply": "...", "sources": ["4. Late Payment Charges Policy (2025) ... > 4.2 Charges that apply", ...] }`.
Errors return `{ "error": "..." }` with status 400 (bad input), 500 (no key) or 502 (model call failed).

#### Cost and limits

A typical message uses about 3,000 input tokens, which costs well under ₹1 at current
OpenRouter prices. The endpoint is public and has no rate limiting, so set a spending
limit on your OpenRouter key.

### Demo mode

If `NEXT_PUBLIC_CHAT_API_URL` is not set, the widget runs in demo mode. Each message
gets a fixed reply after 800ms, saying the assistant is not connected yet, and the
panel header shows a "Demo mode" tag. No network requests are made.

Never put API keys in a `NEXT_PUBLIC_` variable: those are visible to every visitor.

## Changing the version badge

The footer shows `Assistant version: <value>`. The value comes from the
`NEXT_PUBLIC_ASSISTANT_VERSION` environment variable and defaults to
`not installed`.

- Locally: create `web/.env.local` containing `NEXT_PUBLIC_ASSISTANT_VERSION=v1.0`,
  then restart `npm run dev`.
- On Vercel: add the variable under Project Settings → Environment Variables and
  redeploy.

`NEXT_PUBLIC_` variables are baked in at build time, so a rebuild is needed
after every change.

## Disclaimer

FinEdge Capital is a fictional company created for training. All names, figures
and policies are invented and are not real financial offers.
