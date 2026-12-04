# The Black Gallery

Front-end multi-page web application built for **La Nuit de l'Info 2026**.

---

## Tech Stack

- **Framework:** Next.js `16.0.10` (App Router, Turbopack, static export)
- **UI Library:** React `19.2.1`
- **Language:** TypeScript `5.7.3`
- **Styling:** Tailwind CSS `v4` (`@tailwindcss/postcss`) & CSS Modules
- **Icons:** `lucide-react`
- **Browser APIs:** Web Crypto API (`crypto.subtle`), Web Audio API, `localStorage`

---

## Project Structure

```text
├── public/
│   └── black-gallery/artworks/        # Static artwork assets (.jpg)
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root HTML layout & global provider
│   │   ├── globals.css                # Tailwind v4 entry & theme variables
│   │   ├── page.tsx                   # Entry landing page (/)
│   │   └── black-gallery/             # Multi-page application routes
│   │       ├── layout.tsx             # Section layout wrapper
│   │       ├── page.tsx               # Briefing overview (/black-gallery)
│   │       ├── stage-1/page.tsx       # Stage 1 route (/black-gallery/stage-1)
│   │       ├── stage-2/page.tsx       # Stage 2 route (/black-gallery/stage-2)
│   │       ├── stage-3/page.tsx       # Stage 3 route (/black-gallery/stage-3)
│   │       └── welcome/page.tsx       # Completion route (/black-gallery/welcome)
│   └── features/
│       └── black-gallery/
│           ├── BlackGallery.module.css
│           ├── BlackGalleryContext.tsx # Client state & localStorage persistence
│           ├── collection-data.ts     # Stage 3 dataset & metadata
│           ├── crypto.ts              # Input normalization & SHA-256 hashing
│           ├── useClandestineAudio.ts # Web Audio API sound hooks
│           ├── index.ts               # Module exports
│           └── components/            # Shared UI components
├── next.config.ts                     # Static HTML export config (output: "export")
├── postcss.config.mjs                 # PostCSS / Tailwind v4 config
├── tsconfig.json                      # TypeScript config
└── package.json                       # Scripts & dependencies
```

---

## Prerequisites

- **Node.js** `>= 20`
- **pnpm** `>= 9`

---

## Getting Started

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Start the local development server:**
   ```bash
   pnpm dev
   ```
   Open `http://localhost:3000` in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts Next.js in development mode with Turbopack |
| `pnpm build` | Compiles and exports the static multi-page site into `./out` |
| `pnpm start` | Starts the Next.js server |
| `pnpm typecheck` | Runs `tsc --noEmit` to validate TypeScript types |

---

## Static Build & Deployment

Running `pnpm build` generates a standalone static site in the `out/` directory (HTML, CSS, JS, and images) with no server runtime required. It can be deployed directly to any static host (Vercel, Cloudflare Pages, Netlify, etc.) using:

- **Build command:** `pnpm build`
- **Output directory:** `out`
