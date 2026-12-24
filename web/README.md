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

## The chat slot (your task)

`components/ChatSlot.tsx` is an inert placeholder: a round button fixed at the
bottom-right with the tooltip "Assistant coming soon". It is rendered once in
`app/layout.tsx`, so it appears on every page. Replace it with your chat widget.
Nothing else on the site is fixed to the bottom-right corner, and the footer has
extra bottom padding so the button never covers footer text.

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
