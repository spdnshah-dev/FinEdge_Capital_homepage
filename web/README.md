# FinEdge Capital website (training project)

FinEdge Capital is a **fictional** lender used in a training course. This folder
holds the home page and shared site shell. It is a static Next.js site with no
backend, no API routes and no secrets.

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

### Connecting a backend

Set `NEXT_PUBLIC_CHAT_API_URL` to the base URL of your chat service, for example
in `web/.env.local`:

```bash
NEXT_PUBLIC_CHAT_API_URL=http://localhost:8000
```

The widget then sends:

```http
POST {NEXT_PUBLIC_CHAT_API_URL}/chat
Content-Type: application/json

{ "conversation_id": "a-uuid", "message": "How much do I owe?" }
```

and expects `{ "reply": "..." }` back. Any other status or response shape is
treated as an error. `conversation_id` is created once per browser tab with
`crypto.randomUUID()` and kept in `sessionStorage`.

The backend runs on a different origin from the website, so it must allow CORS
requests from the site's address. As with the version badge, this variable is baked
in at build time: restart `npm run dev`, or rebuild and redeploy on Vercel, after
changing it.

### Demo mode

If `NEXT_PUBLIC_CHAT_API_URL` is not set, the widget runs in demo mode. Each message
gets a fixed reply after 800ms, saying the assistant is not connected yet, and the
panel header shows a "Demo mode" tag. No network requests are made.

Never put API keys in `web/`. Anything starting with `NEXT_PUBLIC_` is visible to
every visitor.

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
