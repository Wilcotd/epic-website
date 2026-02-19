# Epic | Frozen food, done right

Next.js app with TypeScript, Tailwind CSS, and shadcn-style UI components. Implements the **Epic** brand from the [Figma design (Dev-Piexels)](https://www.figma.com/design/2kIl3Vxu56BDRSoZdNuAQH/Dev-Piexels), including:
- Homepage (desktop + mobile layouts from nodes 1926-678, 1926-974)
- Contact page with form
- Navbar, footer, and route scaffolding for Catalog, Login, Become wholesaler, Our products, Who we serve, About Epic, Find us, News

## Stack

- **Next.js** (App Router) with **TypeScript**
- **Tailwind CSS** for styling
- **shadcn/ui**-style components: Button, Input, Label, Card (in `src/components/ui/`)
- Reusable **Navbar** and **Footer** in `src/components/layout/`

## Design tokens

CSS variables in `src/app/globals.css` and `tailwind.config.ts` define colors and spacing. When you have access to the Figma file variables (e.g. via Figma MCP or export), update:

- `src/app/globals.css` – `:root` and `.dark` variables
- `tailwind.config.ts` – `theme.extend.colors` and `spacing`

## Pages

| Route | Status |
|-------|--------|
| `/` | Homepage (hero, cards, CTA) |
| `/contact` | Contact form with basic state; API hook ready |
| `/articles` | Archive shell |
| `/articles/[id]` | Single article shell |
| `/recipes` | Archive shell |
| `/recipes/[id]` | Single recipe shell |
| `/who-we-work-with` | Shell |
| `/assortment` | Shell |
| `/find-us` | Shell |
| `/about-us` | Shell |

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Figma

- Homepage: `node-id=1926-1601`
- Contact: `node-id=1926-1598`

To use a Figma MCP server with your token, add it to your Cursor MCP config and set `FIGMA_ACCESS_TOKEN` in `.env` (see `.env.example`).

## Accessibility

- Semantic HTML (`<header>`, `<main>`, `<section>`, `<nav>`)
- Focus states and keyboard navigation on interactive elements
- Form labels and `aria-*` where relevant (e.g. contact form, mobile menu)
