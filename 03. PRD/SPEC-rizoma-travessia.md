# Specification: Rizoma Travessia — Complete Digital Presence

## Overview

This spec translates the PRD (`PRD-rizoma-travessia.md`), UX Implementation Plan (`ux-implementation-plan.md`), and Funnel Strategy (`funnel-strategy.md`) into a file-by-file implementation guide for a React/Next.js developer.

The project is a marketing website with 8 pages that functions as a complete sales funnel for Flávia, an esquizoanalista based in Barcelona. The site targets Brazilians in crisis abroad and converts them into 50 EUR/session bookings. The brand identity is derived from Flávia's watercolor artwork — warm parchment, botanical green (musgo), wine-berry (vinho), golden ochre — and is fully codified in the official Brand Kit at `/Users/rodrigo.seoane/local-sites/rizoma-travessia/04. Brand/files/`.

**Tech stack**: Next.js 15 (App Router) + React 19 + Tailwind CSS 4 + Shadcn/ui + Vercel
**Language**: TypeScript throughout
**Content delivery**: Substack RSS (ISR) for blog; Calendly InlineWidget for booking
**All text is in Brazilian Portuguese** (`lang="pt-BR"`)

---

## Assumptions

- Substack publication URL will be `rizomatravessia.substack.com` — use `NEXT_PUBLIC_SUBSTACK_URL` env var so it can be changed.
- Calendly URL will be provided by Flávia and stored in `NEXT_PUBLIC_CALENDLY_URL`.
- Portrait photo and lead magnet PDF content will be provided by Flávia as placeholder images/text can be used during development.
- Contact email is `contato@rizomatravessia.com` — stored in `NEXT_PUBLIC_CONTACT_EMAIL`.
- Instagram handle is `@rizomatravessia` — stored in `NEXT_PUBLIC_INSTAGRAM_HANDLE`.
- Production domain is `rizomatravessia.com` — stored in `NEXT_PUBLIC_SITE_URL`.
- Calendly is on the Free plan; `pageSettings` color overrides will be coded but may not visually apply until upgraded.
- The blog slug is extracted from the Substack post URL path (`/p/slug-here` → `slug-here`).
- No dark mode is implemented (not aligned with brand per PRD section 9).

---

## Implementation Order

Follow this order to match the PRD phased delivery plan:

1. Project setup (config files, layout, design system)
2. Shared components (Nav, Footer, EmailCaptureForm, CalendlyEmbed)
3. `/servicos` and `/agendar` (Phase 1 — live conversion)
4. `/sobre` (Phase 1 — authority)
5. `/guia` and `/obrigado` (Phase 2 — lead capture)
6. `/` home page (Phase 2 — complete)
7. Blog infrastructure (`lib/substack.ts`), `/blog`, `/blog/[slug]` (Phase 3)
8. SEO infrastructure: sitemap, robots, JSON-LD, OG images (Phase 3)

---

## Files to Copy Directly (Brand Kit)

These three files are production-ready and must be copied verbatim from the Brand Kit into the Next.js project. Do not recreate them.

### `app/globals.css`
- Copy from `/Users/rodrigo.seoane/local-sites/rizoma-travessia/04. Brand/files/globals.css`
- Contains all CSS custom properties (light and dark mode tokens), body base styles, and Tailwind Typography prose overrides
- Key values to be aware of:
  - `--background: 38 33% 93%` → pergaminho `#F5F0E6`
  - `--primary: 100 22% 33%` → musgo `#4E6339`
  - `--secondary: 348 32% 38%` → vinho `#804854`
  - `--accent: 38 58% 52%` → ocre `#C99A3E`
  - `--radius: 0.625rem` → 10px border radius base
  - `--ring: 348 32% 38%` → focus rings use vinho color

### `tailwind.config.js` (project root)
- Copy from `/Users/rodrigo.seoane/local-sites/rizoma-travessia/04. Brand/files/tailwind.config.js`
- Provides: `max-w-narrow` (560px), `max-w-content` (720px), `max-w-hero` (800px), `max-w-wide` (960px)
- Provides: `text-display`, `text-display-sm`, `text-heading-lg`, `text-heading-md`, `text-heading-sm`, `text-body-lg`, `text-body`, `text-body-sm`, `text-caption`
- Provides: font families `font-serif` (Playfair Display) and `font-sans` (Source Sans 3)
- Provides: shadows `shadow-card`, `shadow-elevated`, `shadow-soft`
- Provides: spacing `p-section` (4rem), `p-section-lg` (6rem)
- Provides: extended palette colors `mauve`, `sage`, `rosa`
- Container max-width is capped at 960px; do not widen for any page
- Plugins required: `tailwindcss-animate`, `@tailwindcss/typography`

### `components.json` (project root)
- Copy from `/Users/rodrigo.seoane/local-sites/rizoma-travessia/04. Brand/files/components.json`
- Configures Shadcn/ui: `style: default`, `baseColor: stone`, `rsc: true`, `tsx: true`
- Path aliases: `@/components`, `@/components/ui`, `@/lib`, `@/hooks`
- Icon library: `lucide`

---

## Files to Create

### Configuration and Setup

---

#### `.env.local` (project root, not committed)

Create this file with the following variables. All are public (safe for client-side); they configure external service URLs and contact info.

```
NEXT_PUBLIC_SITE_URL=https://rizomatravessia.com
NEXT_PUBLIC_SUBSTACK_URL=https://rizomatravessia.substack.com
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/flavia-rizomatravessia
NEXT_PUBLIC_CONTACT_EMAIL=contato@rizomatravessia.com
NEXT_PUBLIC_INSTAGRAM_HANDLE=rizomatravessia
```

---

#### `.env.example` (project root, committed)

Same keys as `.env.local` but with placeholder values as documentation for other developers.

---

#### `next.config.ts` (project root)

```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'substackcdn.com',
      },
      {
        protocol: 'https',
        hostname: '*.substack.com',
      },
    ],
  },
}

export default nextConfig
```

- Allow Substack CDN image domains for blog post images served via RSS
- No other special configuration required

---

### `app/layout.tsx`

The root layout. Rendered for every page.

- Set `<html lang="pt-BR">`
- Load Google Fonts via `next/font/google`:
  - `Playfair_Display` with `subsets: ['latin']`, `weight: ['400', '600', '700']`, `variable: '--font-serif'`, `display: 'swap'`
  - `Source_Sans_3` with `subsets: ['latin']`, `weight: ['400', '600']`, `variable: '--font-sans'`, `display: 'swap'`
- Apply both font CSS variables to `<body>` className alongside `font-sans bg-background text-foreground antialiased`
- Render a skip-link as the very first element in `<body>`: `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md">Ir para o conteúdo</a>`
- Render `<Header />` (the Nav component)
- Render `<main id="main-content">{children}</main>`
- Render `<Footer />`
- Render `<MobileStickyCtaBar />` (visible only on mobile after scroll)
- Import and render `<Analytics />` from `@vercel/analytics/react`
- Import and render `<SpeedInsights />` from `@vercel/speed-insights/next`
- Define static `metadata` export:
  ```typescript
  export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL!),
    title: {
      default: 'Rizoma Travessia — Esquizoanálise para Brasileiros',
      template: '%s | Rizoma Travessia',
    },
    description: 'Esquizoanálise online para brasileiros em crise com o mundo — e consigo mesmos. Com Flávia, esquizoanalista em Barcelona.',
    openGraph: {
      siteName: 'Rizoma Travessia',
      locale: 'pt_BR',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
    },
    robots: {
      index: true,
      follow: true,
    },
  }
  ```

---

### `app/robots.ts`

```typescript
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL}/sitemap.xml`,
  }
}
```

---

### `app/sitemap.ts`

```typescript
import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/substack'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts()
  const blogEntries = posts.map((post) => ({
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.pubDate),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${process.env.NEXT_PUBLIC_SITE_URL}/`, changeFrequency: 'monthly', priority: 1.0 },
    { url: `${process.env.NEXT_PUBLIC_SITE_URL}/sobre`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${process.env.NEXT_PUBLIC_SITE_URL}/servicos`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${process.env.NEXT_PUBLIC_SITE_URL}/blog`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${process.env.NEXT_PUBLIC_SITE_URL}/guia`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${process.env.NEXT_PUBLIC_SITE_URL}/agendar`, changeFrequency: 'monthly', priority: 0.9 },
  ]

  return [...staticRoutes, ...blogEntries]
}
```

- Calls `getAllPosts()` from the Substack lib to include all blog slugs
- If `getAllPosts()` throws, catch the error and return only static routes (do not break the build)

---

### `lib/substack.ts`

The single service module for all Substack RSS data fetching. All blog pages import exclusively from this file.

```typescript
export interface SubstackPost {
  slug: string        // extracted from link: /p/slug → "slug"
  title: string
  excerpt: string     // from <description> tag, stripped of HTML, max 200 chars
  content: string     // raw HTML from <content:encoded>
  pubDate: string     // ISO 8601 string
  link: string        // full Substack post URL
  readingTime: number // estimated minutes: Math.ceil(wordCount / 200)
}
```

**Functions to implement**:

1. `getAllPosts(): Promise<SubstackPost[]>`
   - Fetches `${process.env.NEXT_PUBLIC_SUBSTACK_URL}/feed` using `next/fetch` with `{ next: { revalidate: 3600 } }`
   - Parses XML response using the `rss-parser` package (or `substack-feed-api`)
   - Maps each item to `SubstackPost` interface
   - Extracts slug: take the `link` field, parse as URL, get the last path segment (e.g., `https://rizomatravessia.substack.com/p/o-que-e-esquizoanalise` → `o-que-e-esquizoanalise`)
   - Strips HTML from description for excerpt using a regex: `excerpt.replace(/<[^>]*>/g, '').slice(0, 200).trim()`
   - Calculates reading time from word count of content
   - On any fetch or parse error: logs the error and returns an empty array `[]` (never throws — the UI handles the empty state)

2. `getPostBySlug(slug: string): Promise<SubstackPost | null>`
   - Calls `getAllPosts()` and finds the post where `post.slug === slug`
   - Returns `null` if not found
   - Used by `/blog/[slug]` page

3. `getRelatedPosts(currentSlug: string, count: number = 3): Promise<SubstackPost[]>`
   - Calls `getAllPosts()`, filters out the current post by slug, returns the first `count` items
   - Used by the "Continue lendo" section in blog articles

**Package preference**: Use `rss-parser` as it is more widely maintained. Install with `npm install rss-parser`. Import as:
```typescript
import Parser from 'rss-parser'
type CustomFeed = { /* no extra fields needed */ }
type CustomItem = { 'content:encoded': string }
const parser = new Parser<CustomFeed, CustomItem>({
  customFields: { item: ['content:encoded'] }
})
```

---

### `lib/utils.ts`

Standard Shadcn/ui utility file (auto-generated by Shadcn CLI).

- Contains `cn()` function combining `clsx` and `tailwind-merge`
- Do not modify after Shadcn generates it

---

### `lib/structured-data.ts`

Helper functions that return JSON-LD structured data objects for each page type.

```typescript
export function getProfessionalServiceSchema() { /* returns ProfessionalService + Person */ }
export function getPersonSchema() { /* returns Person schema for /sobre */ }
export function getServiceSchema() { /* returns Service schema with offer: 50 EUR */ }
export function getBlogSchema() { /* returns Blog schema */ }
export function getArticleSchema(post: SubstackPost) { /* returns Article schema */ }
```

Each function returns a plain JavaScript object matching the schema.org type. Pages inject them as:
```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
/>
```

**`getProfessionalServiceSchema()`** — for Home page:
```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Rizoma Travessia",
  "description": "Esquizoanálise online para brasileiros em crise com o mundo e consigo mesmos.",
  "url": "https://rizomatravessia.com",
  "provider": {
    "@type": "Person",
    "name": "Flávia",
    "jobTitle": "Esquizoanalista",
    "address": { "@type": "PostalAddress", "addressLocality": "Barcelona", "addressCountry": "ES" }
  },
  "areaServed": "Worldwide",
  "availableLanguage": "Portuguese",
  "priceRange": "50 EUR/sessão"
}
```

**`getArticleSchema(post)`** — for blog article pages:
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "<post.title>",
  "author": { "@type": "Person", "name": "Flávia" },
  "datePublished": "<post.pubDate>",
  "publisher": { "@type": "Organization", "name": "Rizoma Travessia" }
}
```

---

### Shared UI Components

---

#### `components/layout/header.tsx`

Desktop + mobile navigation. This is a Server Component that renders a client child for the mobile sheet.

**Desktop layout** (visible at `md:flex`, hidden below):
- `<header>` with `className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm"`
- Inner container: `max-w-wide mx-auto px-6 py-4 flex items-center justify-between`
- Left: logo text "RIZOMA TRAVESSIA" as `<Link href="/">` with `className="font-serif font-bold tracking-wide text-foreground"`
- Center: `<nav>` wrapping 4 `<Link>` elements: Início (`/`), Sobre (`/sobre`), Serviços (`/servicos`), Blog (`/blog`)
  - Each link: `className="text-body text-muted-foreground hover:text-foreground transition-colors"`
  - Active state: use `usePathname()` hook (requires `'use client'` in the nav links sub-component) to add `className="text-foreground font-semibold underline underline-offset-4"` when `pathname === href`
- Right: `<Button asChild>` wrapping `<Link href="/agendar">Agendar Sessão</Link>` with `variant="default"` (musgo background)

**Mobile layout** (visible below `md:hidden`):
- Logo on the left (same as desktop)
- Hamburger icon button on the right (use Phosphor `List` icon, 24px) that opens a Shadcn `<Sheet>`
- `<Sheet>` slides from the right; contains all 4 nav links stacked vertically plus a full-width "Agendar Sessão" button

**Active link detection**: Create a `components/layout/nav-links.tsx` client component with `'use client'` that uses `usePathname()` from `next/navigation`. Import this into the header.

**Props**: None (reads env vars and uses hardcoded site structure)

**Accessibility**: `<nav aria-label="Navegação principal">`, hamburger button has `aria-label="Abrir menu"`, Sheet has `aria-label="Menu de navegação"`

---

#### `components/layout/footer.tsx`

Global footer. Server Component.

- `<footer>` with `className="bg-foreground text-background"` (dark earth background)
- Inner container: `max-w-wide mx-auto px-6 py-12`
- Content layout: centered text or two-column on desktop
- Brand name: "RIZOMA TRAVESSIA" in `font-serif font-bold text-heading-sm`
- Tagline: "Flávia — Esquizoanalista | Barcelona" in `text-body-sm opacity-80`
- Instagram link: `<a href="https://instagram.com/${process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE}" target="_blank" rel="noopener noreferrer">@{handle}</a>`
- Email link: `<a href="mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}">{email}</a>`
- Copyright: `© {new Date().getFullYear()} Rizoma Travessia` in `text-caption opacity-60`
- Separator between content and copyright

---

#### `components/layout/mobile-sticky-cta.tsx`

Client component (`'use client'`). Fixed CTA bar at the bottom of the mobile viewport.

- Only rendered on mobile (controlled by the parent or CSS: `md:hidden`)
- Appears after user scrolls 300px: use `useEffect` with a `window.addEventListener('scroll', ...)` listener; toggle a `visible` state boolean
- When `visible === false`: `className="translate-y-full"` (hidden below viewport)
- When `visible === true`: `className="translate-y-0"` with `transition-transform duration-300`
- Container: `fixed bottom-0 left-0 right-0 z-50 p-3 bg-background border-t border-border`
- Full-width `<Button asChild>` with `<Link href="/agendar">Agendar Sessão</Link>` at `h-[56px]`

---

#### `components/email-capture-form.tsx`

Reusable client component (`'use client'`). Used on: Home page lead magnet section, `/guia` page, and inline in blog articles.

**Props**:
```typescript
interface EmailCaptureFormProps {
  buttonLabel?: string     // default: "Quero receber o guia"
  microcopy?: string       // default: "Sem spam. Cancele quando quiser."
  source?: string          // tracking identifier, e.g. "home", "guia", "blog-inline"
  onSuccess?: () => void   // optional callback (used on /guia to trigger redirect)
  className?: string
}
```

**States to implement** (use a `status` state of type `'idle' | 'loading' | 'error' | 'success'`):
- `idle`: Default empty form — Shadcn `<Input type="email">` + `<Button type="submit">`
- `loading`: Button shows spinner icon + "Enviando..." text; input disabled
- `error`: Inline error message below input with `text-destructive text-body-sm`; `aria-live="polite"` on the error container
- `success`: If `onSuccess` prop is provided, call it (parent handles redirect); otherwise show a brief confirmation message

**Submission logic**:
1. Client-side validate email format with a regex before submitting
2. If invalid: set status to `'error'`, display "Por favor, insira um e-mail válido"
3. If valid: POST to `${process.env.NEXT_PUBLIC_SUBSTACK_URL}/api/v1/free` with body `{ email, first_url: window.location.href }`
4. On success (200 or 201): set status to `'success'`, call `onSuccess()` if provided
5. On network error or non-2xx response: set status to `'error'`, display "Algo deu errado. Tente novamente."
6. Fallback: if the POST fails consistently, add a secondary link below the form pointing to `${process.env.NEXT_PUBLIC_SUBSTACK_URL}/subscribe` (opens in new tab)

**Shadcn components used**: `Input`, `Button`, `Label`

**Accessibility**: `<Label>` associated with `<Input>` via `htmlFor`/`id`. Error message has `role="alert"` and `aria-live="polite"`. Button has `aria-disabled={status === 'loading'}`.

---

#### `components/article-card.tsx`

Reusable Server Component. Used on `/blog` listing grid and "Continue lendo" section in article pages.

**Props**:
```typescript
interface ArticleCardProps {
  title: string
  excerpt: string
  pubDate: string       // ISO string, formatted with toLocaleDateString('pt-BR')
  slug: string
  showExcerpt?: boolean // default true; set false for "Continue lendo" compact cards
}
```

- Renders as a `<article>` element
- Wraps in a `<Link href={/blog/${slug}}>` that covers the whole card (with `aria-label={title}`)
- Structure:
  - `<time className="text-caption text-muted-foreground">` — formatted date
  - `<h2 className="text-heading-sm font-serif mt-2">` — title
  - `<p className="text-body-sm text-muted-foreground mt-2">` — excerpt (if `showExcerpt`)
  - "Ler" text with ArrowRight icon from Phosphor (16px) in `text-secondary hover:text-primary`
- Card styling: `bg-card rounded-lg p-6 shadow-soft border border-border hover:shadow-card transition-shadow`

---

#### `components/section-cta.tsx`

Reusable Server Component for the recurring "creme background, centered CTA" sections.

**Props**:
```typescript
interface SectionCtaProps {
  heading: string          // heading-md
  body?: string            // body text below heading
  primaryLabel: string     // primary button text
  primaryHref: string      // primary button link
  secondaryLabel?: string  // optional text link
  secondaryHref?: string   // optional text link href
  maxWidth?: 'narrow' | 'content' | 'hero' | 'wide'  // default: 'narrow'
  className?: string
}
```

- Container: `bg-card rounded-xl p-12 text-center mx-auto` + `max-w-{maxWidth}`
- Heading: `text-heading-md font-serif`
- Body: `text-body text-muted-foreground mt-3`
- Primary button: `<Button asChild variant="default">` wrapping `<Link>`
- Secondary: `<Link className="text-body-sm text-muted-foreground hover:text-foreground underline underline-offset-4">`

---

### Page Components

---

### `app/page.tsx` — Home / SEO Landing Page

**Rendering**: SSG (no `revalidate` export, no dynamic fetch)

**Metadata export**:
```typescript
export const metadata: Metadata = {
  title: 'Terapeuta Online para Brasileiros no Exterior | Rizoma Travessia',
  description: 'Esquizoanálise online para brasileiros que estão em crise com o mundo e consigo mesmos. Com Flávia, esquizoanalista em Barcelona.',
  openGraph: { type: 'website' },
}
```

**JSON-LD**: Render `getProfessionalServiceSchema()` from `lib/structured-data.ts`

**Sections (in order from top to bottom)**:

**1. Hero Section**
- Container: `max-w-hero mx-auto px-6 py-section-lg text-center`
- `<h1 className="text-display font-serif text-foreground">`: "Você não precisa se encaixar. Precisa inventar outros mundos possíveis."
- `<p className="text-body-lg text-muted-foreground mt-6 max-w-content mx-auto">`: "Esquizoanálise online para brasileiros que estão em crise com o mundo — e consigo mesmos."
- CTA row: `flex flex-col sm:flex-row gap-4 justify-center mt-10`
  - `<Button asChild size="lg">`: "Agendar uma sessão" → `/agendar`
  - `<Link className="text-body text-muted-foreground hover:text-foreground underline underline-offset-4 self-center">`: "Baixar guia gratuito" → `/guia`

**2. "Você se reconhece?" Section**
- Container: `max-w-wide mx-auto px-6 py-section`
- `<h2 className="text-heading-lg font-serif text-center mb-10">`: "Você se reconhece?"
- 2x2 grid: `grid grid-cols-1 sm:grid-cols-2 gap-6`
- Each card: `<blockquote className="bg-card border border-border rounded-lg p-6 shadow-soft">` with `<p className="text-body-lg italic text-foreground">` containing one of the four audience quotes:
  1. "Me sinto estranha em todos os lugares — não me reconheço mais no Brasil, mas também não sou daqui."
  2. "Tentei terapia mas parece que o terapeuta quer me 'consertar' para encaixar numa caixa que eu nunca coube."
  3. "Minha vida mudou mas eu não sei quem sou nessa vida nova."
  4. "Preciso de alguém que fale minha língua — não só o português, mas meu jeito de ver o mundo."

**3. "O que é diferente" Section**
- Container: `max-w-hero mx-auto px-6 py-section`
- `<h2 className="text-heading-lg font-serif">`: "Isso não é terapia convencional."
- 3–4 `<p className="text-body text-foreground/80 mt-4">` paragraphs explaining esquizoanálise differentiator in non-academic language (placeholder: use bracket text like `[Texto sobre o diferencial da esquizoanálise]`)
- `<Link href="/sobre" className="text-secondary hover:text-primary underline underline-offset-4 text-body mt-6 inline-block">`: "Saiba mais sobre o método →"

**4. Lead Magnet Section**
- Container: `max-w-narrow mx-auto px-6 py-section`
- Wrap the whole section in a `bg-card rounded-2xl p-10 shadow-card` box
- `<h2 className="text-heading-md font-serif text-center mb-2">`: "3 perguntas que podem mudar como você entende sua crise"
- `<p className="text-body-sm text-muted-foreground text-center mb-6">`: brief description of the mini-guide
- `<EmailCaptureForm source="home" onSuccess={() => router.push('/obrigado')} />`
  - Note: this requires `'use client'` — extract the lead magnet section into a `components/home/lead-magnet-section.tsx` client component

**5. "Sobre a Flávia" Section**
- Container: `max-w-wide mx-auto px-6 py-section`
- Desktop: `flex items-start gap-12`; Mobile: `flex flex-col gap-8`
- Photo: `<Image src="/images/flavia-portrait.jpg" alt="Retrato de Flávia, esquizoanalista" width={200} height={200} className="rounded-full object-cover shadow-elevated shrink-0" />` — circular 200px portrait
- Text block:
  - `<h2 className="text-heading-md font-serif">`: "Flávia"
  - `<p className="text-body text-foreground/80 mt-3">`: 3-line bio placeholder `[Bio breve da Flávia — 3 linhas]`
  - `<p className="text-body-sm text-muted-foreground mt-2">`: Formation line placeholder `[Formação resumida]`
  - `<Link href="/sobre" className="text-secondary hover:text-primary underline underline-offset-4 text-body mt-4 inline-block">`: "Conheca minha história →"

**Responsive**:
- Hero: `py-12 md:py-section-lg`, text smaller on mobile
- Quote grid: single column on mobile (`grid-cols-1 sm:grid-cols-2`)
- "Sobre a Flávia": `flex-col md:flex-row`

---

### `app/sobre/page.tsx` — About Page

**Rendering**: SSG

**Metadata export**:
```typescript
export const metadata: Metadata = {
  title: 'Sobre Flávia — Esquizoanalista em Barcelona',
  description: 'Conheça Flávia — filósofa, esquizoanalista, inventora de mundos possíveis. Sua história, seu método, e por que ela faz o que faz.',
}
```

**JSON-LD**: Render `getPersonSchema()` from `lib/structured-data.ts`

**Sections (in order)**:

**1. Personal Hero**
- Container: `max-w-hero mx-auto px-6 py-section`
- Desktop layout: `flex items-start gap-12`; Mobile: `flex-col`
- Photo: `<Image src="/images/flavia-portrait.jpg" alt="Flávia sorrindo em ambiente natural" width={280} height={380} priority className="rounded-xl object-cover shadow-elevated shrink-0" />` — use `priority` prop (LCP element)
- Text block:
  - `<h1 className="text-display font-serif">`: "Flávia"
  - `<p className="text-heading-lg font-serif text-muted-foreground mt-2">`: "Filósofa. Esquizoanalista. Inventora de mundos possíveis."
  - `<p className="text-body text-foreground/80 mt-6 leading-relaxed">`: Opening paragraph — who she is, where she comes from, why Barcelona `[Parágrafo de abertura]`

**2. "Minha travessia" Section**
- Container: `max-w-content mx-auto px-6 py-section`
- `<h2 className="text-heading-lg font-serif mb-8">`: "Minha travessia"
- 3–5 `<p className="text-body text-foreground/80 mb-6 leading-relaxed">` paragraphs — narrative storytelling, not résumé `[Texto narrativo da travessia da Flávia]`

**3. Method Section — "O que é esquizoanálise?"**
- Container: `max-w-content mx-auto px-6 py-section`
- `<h2 className="text-heading-lg font-serif mb-6">`: "O que é esquizoanálise?"
- 2–3 `<p>` paragraphs with accessible (non-academic) explanation `[Explicação acessível do método]`
- Visual comparison block (not a table): `grid grid-cols-1 md:grid-cols-2 gap-6 mt-8`
  - Left column: `bg-muted rounded-lg p-6`
    - `<h3 className="text-heading-sm font-serif mb-3 text-muted-foreground">`: "Terapia convencional"
    - `<p className="text-body">`: "Pergunta: o que há de errado com você?"
  - Right column: `bg-primary/10 rounded-lg p-6 border border-primary/20`
    - `<h3 className="text-heading-sm font-serif mb-3 text-primary">`: "Esquizoanálise"
    - `<p className="text-body">`: "Pergunta: que outros mundos você pode inventar?"

**4. Formation Section**
- Container: `max-w-content mx-auto px-6 py-12`
- `<h2 className="text-heading-md font-serif mb-6">`: "Formação e percurso"
- `<ul className="space-y-2">` with `<li className="text-body text-foreground/80">` items — factual formation list `[Lista de formação]`

**5. CTA Section**
- Use `<SectionCtaSection>` component with:
  - `heading="Se algo aqui ressoou, vamos conversar."`
  - `body="Uma sessão não é compromisso — é um encontro."`
  - `primaryLabel="Agendar uma sessão"`
  - `primaryHref="/agendar"`

**Responsive**:
- Hero: photo above text on mobile, full-width rounded image
- Comparison block: stacks vertically on mobile (conventional on top)

---

### `app/servicos/page.tsx` — Services / Sales Page

**Rendering**: SSG

**Metadata export**:
```typescript
export const metadata: Metadata = {
  title: 'Sessão Individual de Esquizoanálise — 50 EUR | Rizoma Travessia',
  description: 'Esquizoanálise online para brasileiros. Sessões individuais de 50 min, 50 EUR. Sem pacotes obrigatórios. Agende com Flávia em Barcelona.',
}
```

**JSON-LD**: Render `getServiceSchema()` from `lib/structured-data.ts`

**Sections (in order)** — this is a long-form sales page, CTA button appears 3 times:

**1. Offer Hero**
- Container: `max-w-hero mx-auto px-6 py-section text-center`
- `<h1 className="text-display font-serif">`: "Sessão Individual de Esquizoanálise"
- `<p className="text-heading-lg font-serif text-muted-foreground mt-4 max-w-content mx-auto">`: "Um espaço para inventar outros modos de existir — com alguém que fala a sua língua."
- `<p className="text-body text-muted-foreground mt-4">`: "Online (Brasil e exterior) ou presencial (Barcelona). Em português."
- CTA button: `<Button asChild size="lg" className="mt-8">` → `/agendar`: "Agendar minha sessão — 50€"

**2. "Para quem é" Section**
- Container: `max-w-content mx-auto px-6 py-section`
- `<h2 className="text-heading-lg font-serif mb-8">`: "Para quem é este trabalho"
- `<ul className="space-y-4">` — each `<li>` has `flex items-start gap-3` with:
  - `<ArrowRight className="text-secondary mt-1 shrink-0" size={20} />` (Phosphor icon)
  - `<p className="text-body">` containing audience language copy:
    1. "Você sente que não pertence — nem ao lugar de onde veio, nem onde está agora"
    2. "A terapia convencional parece querer te 'consertar' para encaixar numa caixa que você nunca coube"
    3. "Você quer entender seus padrões sem ficar presa no mesmo looping"
    4. "Precisa de alguém que entenda o que é ser brasileira longe do Brasil"
    5. "Quer inventar modos de vida mais potentes"

**3. "Como funciona" Section**
- Container: `max-w-content mx-auto px-6 py-section`
- `<h2 className="text-heading-lg font-serif mb-10">`: "Como funciona"
- 3-step sequence: `space-y-8`
  - Each step: `flex items-start gap-6`
    - Step number: `<span className="text-display font-serif text-primary/20 leading-none shrink-0">` with "①", "②", "③"
    - Text block:
      - `<h3 className="text-heading-sm font-serif">`: step title
      - `<p className="text-body-sm text-muted-foreground mt-1">`: step description
  - Step 1: "Você agenda um horário" / "Escolha o dia e horário que funciona para você via Calendly."
  - Step 2: "Nos encontramos online (ou presencial)" / "Sessões de ~50 minutos via Google Meet. Presencial em Barcelona mediante disponibilidade."
  - Step 3: "Começamos a cartografar juntas" / "Não há modelo pronto. O trabalho se inventa no encontro."

**4. "O que esperar" Section**
- Container: `max-w-content mx-auto px-6 py-section`
- `<h2 className="text-heading-lg font-serif mb-8">`: "O que esperar (e o que não esperar)"
- Two-column grid: `grid grid-cols-1 md:grid-cols-2 gap-8`
  - Left — "Espere": `bg-primary/5 rounded-xl p-8 border border-primary/15`
    - `<h3 className="text-heading-sm font-serif text-primary mb-4">`: "Espere"
    - `<ul className="space-y-3">` with 4 items: "Escuta profunda", "Perguntas que deslocam", "Espaço para inventar", "Português do Brasil"
  - Right — "Não espere": `bg-muted rounded-xl p-8 border border-border`
    - `<h3 className="text-heading-sm font-serif text-muted-foreground mb-4">`: "Não espere"
    - `<ul className="space-y-3">` with 5 items: "Diagnósticos", "Receitas prontas", "'Consertos'", "Adaptação forçada", "Looping no sintoma"

**5. Investment Section** (CTA #2)
- Container: `max-w-narrow mx-auto px-6 py-section`
- Wrap in `bg-card rounded-2xl p-12 text-center shadow-card`
- `<h2 className="text-heading-lg font-serif mb-6">`: "Investimento"
- Price display: `<p className="text-display font-serif text-primary">`: "50 EUR"
- `<p className="text-body text-muted-foreground">`: "por sessão"
- Payment info: `<p className="text-body-sm text-muted-foreground mt-4">`: "Pagamento via transferência bancária ou PIX. Sessões avulsas — sem pacotes obrigatórios."
- `<Button asChild size="lg" className="mt-6">` → `/agendar`: "Agendar minha sessão"

**6. FAQ Section**
- Container: `max-w-content mx-auto px-6 py-section`
- `<h2 className="text-heading-lg font-serif mb-8">`: "Perguntas frequentes"
- Shadcn `<Accordion type="single" collapsible className="w-full">`
- 5 `<AccordionItem>` entries (each with `<AccordionTrigger>` and `<AccordionContent>`):
  1. Q: "Preciso ter experiência com terapia?" / A: `[Resposta — aguardando Flávia]`
  2. Q: "Qual a diferença entre esquizoanálise e psicanálise?" / A: `[Resposta — aguardando Flávia]`
  3. Q: "Posso agendar de qualquer país?" / A: `[Resposta — aguardando Flávia]`
  4. Q: "E se eu não souber o que falar?" / A: `[Resposta — aguardando Flávia]`
  5. Q: "Como funciona o pagamento?" / A: `[Resposta — aguardando Flávia]`
- AccordionItem min-height: ensure trigger area is at minimum `h-[44px]` for touch target compliance

**7. Final CTA Section** (CTA #3)
- Container: `max-w-narrow mx-auto px-6 py-section text-center`
- `<h2 className="text-heading-md font-serif">`: "Pronta para começar?"
- `<p className="text-body text-muted-foreground mt-3">`: "Se você chegou até aqui, talvez esse encontro já esteja acontecendo."
- `<Button asChild size="lg" className="mt-6">` → `/agendar`: "Agendar minha sessão"

**Responsive**:
- All sections: `py-12 md:py-section` on mobile
- "Para quem é" list: same (single column already)
- "Como funciona" steps: stack vertically (already designed as column)
- "O que esperar": `grid-cols-1 md:grid-cols-2` — on mobile, "Espere" shows first
- Investment block: price and button full-width on mobile
- FAQ accordion: full-width, touch target 44px+ (Shadcn Accordion already handles this)
- Sticky CTA bar visible on mobile (global from `<MobileStickyCtaBar>`)

---

### `app/blog/page.tsx` — Blog Listing

**Rendering**: ISR — export `export const revalidate = 3600`

**Metadata export**:
```typescript
export const metadata: Metadata = {
  title: 'Blog — Reflexões e Cartografias | Rizoma Travessia',
  description: 'Reflexões, cartografias e perguntas que deslocam. Conteúdo da Flávia sobre esquizoanálise, identidade e modos de existir.',
}
```

**JSON-LD**: Render `getBlogSchema()` from `lib/structured-data.ts`

**Data fetching**:
```typescript
const posts = await getAllPosts() // from lib/substack.ts — uses ISR cache
```

**Sections**:

**1. Blog Header**
- Container: `max-w-wide mx-auto px-6 pt-section pb-12`
- `<h1 className="text-display font-serif">`: "Blog"
- `<p className="text-body-lg text-muted-foreground mt-4 max-w-content">`: "Reflexões, cartografias e perguntas que deslocam. Conteúdo da Flávia via Substack."

**2. Article Grid**
- Container: `max-w-wide mx-auto px-6 pb-section`
- If `posts.length === 0`: render fallback `<div className="py-16 text-center">` with text "Conteúdo em breve. Enquanto isso, visite o blog no Substack." and a link to `${process.env.NEXT_PUBLIC_SUBSTACK_URL}`
- If posts exist: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
  - Map over `posts` and render `<ArticleCard key={post.slug} {...post} />`

**3. Newsletter CTA**
- Container: `max-w-narrow mx-auto px-6 py-section`
- `bg-card rounded-2xl p-10 text-center shadow-soft`
- `<h2 className="text-heading-md font-serif">`: "Receba conteúdos como esses"
- `<p className="text-body-sm text-muted-foreground mt-3">`: "Assine a newsletter da Flávia no Substack."
- `<Button asChild variant="outline" className="mt-6">` wrapping `<a href="${SUBSTACK_URL}/subscribe" target="_blank" rel="noopener noreferrer">Assinar newsletter</a>`

---

### `app/blog/[slug]/page.tsx` — Blog Article

**Rendering**: ISR with fallback
```typescript
export const revalidate = 3600
export const dynamicParams = true

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}
```

**Metadata**:
```typescript
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)
  if (!post) return { title: 'Artigo não encontrado' }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.pubDate,
    },
  }
}
```

**Page component logic**:
1. Call `const post = await getPostBySlug(params.slug)`
2. If `post === null`: call `notFound()` from `next/navigation`
3. Call `const relatedPosts = await getRelatedPosts(params.slug, 3)`
4. Calculate inline CTA insertion point: split `post.content` into two halves at approximately 40% word count; render inline CTA between them

**JSON-LD**: Render `getArticleSchema(post)` from `lib/structured-data.ts`

**Sections**:

**1. Article Header**
- Container: `max-w-content mx-auto px-6 pt-section pb-8`
- `<p className="text-caption text-muted-foreground uppercase tracking-widest">`: "BLOG / {formatted date}"
- `<h1 className="text-display-sm font-serif mt-3 leading-tight">`: `{post.title}`
- `<p className="text-caption text-muted-foreground mt-4">`: "Por Flávia · {post.readingTime} min de leitura"

**2. Article Body (first half)**
- Container: `max-w-content mx-auto px-6`
- `<div className="prose prose-stone max-w-none" dangerouslySetInnerHTML={{ __html: firstHalfContent }} />`
- The custom prose styles from `globals.css` apply automatically (serif headings, vinho links, ocre blockquote borders)

**3. Inline CTA** (at ~40% of article)
- Extract this into `components/blog/inline-cta.tsx` — client component
- `max-w-narrow mx-auto my-12 bg-card rounded-xl p-8 border border-border shadow-soft`
- `<h3 className="text-heading-sm font-serif">`: "Quer ir mais fundo?"
- `<p className="text-body-sm text-muted-foreground mt-2">`: "Baixe o guia gratuito com 3 perguntas esquizoanalíticas para cartografar sua crise."
- `<EmailCaptureForm source="blog-inline" buttonLabel="Baixar grátis" microcopy="" onSuccess={() => router.push('/obrigado')} />`

**4. Article Body (second half)**
- `<div className="prose prose-stone max-w-none" dangerouslySetInnerHTML={{ __html: secondHalfContent }} />`

**5. Post-Article CTA**
- Container: `max-w-content mx-auto px-6 py-section text-center`
- `<h2 className="text-heading-md font-serif">`: "Se este texto ressoou..."
- `<p className="text-body text-muted-foreground mt-3">`: "Conheça o trabalho da Flávia ou agende uma conversa."
- Button row: `flex flex-col sm:flex-row gap-4 justify-center mt-8`
  - `<Button asChild>` → `/agendar`: "Agendar sessão"
  - `<Link className="text-body text-secondary hover:text-primary underline underline-offset-4 self-center">` → `/sobre`: "Conhecer mais →"

**6. Related Articles**
- Container: `max-w-wide mx-auto px-6 pb-section`
- `<h2 className="text-heading-md font-serif mb-8">`: "Continue lendo"
- `grid grid-cols-1 md:grid-cols-3 gap-6`
- Map `relatedPosts` to `<ArticleCard key={post.slug} {...post} />`
- If `relatedPosts.length === 0`: do not render this section at all

**Content split logic** (for inline CTA at 40%):
```typescript
function splitContentAtPercent(html: string, percent: number): [string, string] {
  const words = html.split(' ')
  const splitIndex = Math.floor(words.length * percent)
  // Find the nearest closing </p> tag after splitIndex to avoid splitting mid-element
  const firstHalf = words.slice(0, splitIndex).join(' ')
  const secondHalf = words.slice(splitIndex).join(' ')
  return [firstHalf, secondHalf]
}
```

**States**: If the slug exists in `generateStaticParams` but fetching fails at runtime, the page shows the `notFound()` UI. Loading skeleton is handled by Next.js's default Suspense fallback if using `loading.tsx`.

---

### `app/guia/page.tsx` — Lead Magnet Capture Page

**Rendering**: SSG

**Layout**: Reduced navigation — this page uses a different layout that hides the main nav links and shows only the logo and a home link. Implement by passing a `minimal` prop or by using a separate layout segment.

**Implementation approach**: Create `app/guia/layout.tsx` that overrides the root layout for this route only:
- Renders a minimal header: logo "RIZOMA TRAVESSIA" left-aligned linking to `/`, no other nav links, no booking CTA
- Renders `{children}` as `<main>`
- Renders the standard `<Footer />`
- Does NOT render `<MobileStickyCtaBar>`

**Metadata export**:
```typescript
export const metadata: Metadata = {
  title: 'Guia Gratuito — 3 Perguntas que Podem Mudar Como Você Entende Sua Crise',
  description: 'Baixe grátis o mini-guia de esquizoanálise com 3 perguntas para cartografar o que te atravessa. Por Flávia, esquizoanalista.',
  robots: { index: false }, // exclude lead magnet from SEO; it's a conversion page
}
```

**Page structure** (this is a client component because it uses `<EmailCaptureForm>` + router):

Actually, split into server + client:
- `app/guia/page.tsx`: Server Component that renders all static content
- `components/guia/guia-form.tsx`: Client Component (`'use client'`) that contains `<EmailCaptureForm>` with `onSuccess={() => router.push('/obrigado')}`

**Content** (centered, `max-w-narrow mx-auto px-6 py-section-lg text-center`):
- `<Badge className="bg-accent/20 text-accent-foreground border-accent/30">`: "GUIA GRATUITO"
- `<h1 className="text-display font-serif mt-6">`: "3 perguntas que podem mudar como você entende sua crise"
- `<p className="text-body text-muted-foreground mt-6">`: "Um mini-guia esquizoanalítico com 3 perguntas para cartografar o que te atravessa — e começar a ver sua crise como passagem, não como problema."
- `<Separator className="my-8" />`
- `<h2 className="text-heading-sm font-serif text-left">`: "O que você vai encontrar:"
- `<ul className="text-left mt-4 space-y-3">` — 3 items with arrow icon + text:
  1. "Pergunta 1: Para mapear de onde vem o que te atravessa"
  2. "Pergunta 2: Para identificar o que ainda pulsa em você"
  3. "Pergunta 3: Para começar a inventar outros possíveis"
- `<Separator className="my-8" />`
- `<GuiaForm />` (the client component with `<EmailCaptureForm>`)
- `<p className="text-caption text-muted-foreground mt-4">`: "Ao se cadastrar, você recebe o guia + conteúdos da Flávia via e-mail. Sem spam. Cancele quando quiser."

**Responsive**: Single column by design; padding reduces to `py-12 px-4` on mobile.

---

### `app/guia/layout.tsx` — Minimal Layout for Lead Magnet Page

```typescript
export default function GuiaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-border">
        <div className="max-w-wide mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="font-serif font-bold tracking-wide text-foreground">
            RIZOMA TRAVESSIA
          </Link>
          <Link href="/" className="text-body-sm text-muted-foreground hover:text-foreground">
            ← Voltar para o início
          </Link>
        </div>
      </header>
      <main id="main-content">{children}</main>
      <Footer />
    </>
  )
}
```

---

### `app/obrigado/page.tsx` — Thank You Page

**Rendering**: SSG

**Metadata export**:
```typescript
export const metadata: Metadata = {
  title: 'Pronto! Seu Guia Está a Caminho | Rizoma Travessia',
  robots: { index: false }, // exclude from SEO; it's a post-conversion page
}
```

**Content** (`max-w-content mx-auto px-6 py-section-lg text-center`):
- `<h1 className="text-heading-lg font-serif">`: "Pronto. O guia está a caminho."
- `<p className="text-body text-foreground/80 mt-4">`: "Enviamos o mini-guia para o seu e-mail. Se não aparecer em alguns minutos, verifique a pasta de spam ou promoções."
- `<Separator className="my-10" />`
- `<h2 className="text-heading-md font-serif">`: "Enquanto isso..."
- `<p className="text-body text-muted-foreground mt-3">`: "Que tal conhecer o trabalho da Flávia?"
- Button group: `flex flex-col sm:flex-row gap-4 justify-center mt-8`
  - `<Button asChild size="lg">` → `/sobre`: "Conhecer a Flávia"
  - `<Link className="text-body text-secondary hover:text-primary underline underline-offset-4 self-center">` → `/agendar`: "Ou agendar uma sessão →"

---

### `app/agendar/page.tsx` — Booking Page

**Rendering**: SSG (Calendly loads client-side)

**Metadata export**:
```typescript
export const metadata: Metadata = {
  title: 'Agendar Sessão de Esquizoanálise | Rizoma Travessia',
  description: 'Agende sua sessão individual de esquizoanálise com Flávia. Online (Brasil e exterior) ou presencial (Barcelona). 50 EUR/sessão.',
}
```

**Page structure** (Server Component):

- Page heading: `max-w-wide mx-auto px-6 pt-section pb-8`
  - `<h1 className="text-heading-lg font-serif">`: "Agendar uma sessão"

- Two-column layout: `max-w-wide mx-auto px-6 pb-section`
  - `grid grid-cols-1 md:grid-cols-[280px_1fr] gap-12 items-start`

- **Left column** (info sidebar, `md:sticky md:top-24`):
  - `<h2 className="text-heading-sm font-serif mb-4">`: "Como funciona"
  - `<ul className="space-y-3">` with 4 `<li className="flex items-start gap-2 text-body-sm">` items:
    - Check icon + "Sessão de ~50 minutos"
    - Check icon + "Online via Google Meet"
    - Check icon + "Investimento: 50 EUR/sessão"
    - Check icon + "Pagamento após o agendamento"
  - `<Separator className="my-6" />`
  - `<h2 className="text-heading-sm font-serif mb-2">`: "Dúvidas?"
  - `<p className="text-body-sm text-muted-foreground">`: "Escreva para " + `<a href="mailto:{email}" className="text-secondary hover:text-primary underline">{email}</a>`

- **Right column**: `<CalendlyEmbed />` component (see below)

---

#### `components/calendly-embed.tsx`

Client component (`'use client'`) — dynamically imported in `/agendar` with `ssr: false`.

**Implementation**:
```typescript
'use client'

import { useEffect, useState } from 'react'

export default function CalendlyEmbed() {
  const [hasError, setHasError] = useState(false)
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL!

  // Dynamically import react-calendly to avoid SSR issues
  // Use InlineWidget from 'react-calendly'

  return (
    <div className="min-h-[630px] rounded-xl overflow-hidden border border-border">
      {hasError ? (
        <div className="flex items-center justify-center h-[630px] text-center px-6">
          <div>
            <p className="text-body text-muted-foreground">O calendário não carregou.</p>
            <a
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-primary underline text-body mt-3 inline-block"
            >
              Acesse o agendamento diretamente →
            </a>
          </div>
        </div>
      ) : (
        <InlineWidget
          url={calendlyUrl}
          styles={{ minWidth: '320px', height: '630px' }}
          pageSettings={{
            backgroundColor: 'F5F0E6',
            primaryColor: '4E6339',
            textColor: '2D2922',
          }}
        />
      )}
    </div>
  )
}
```

**Dynamic import in `/agendar`**:
```typescript
import dynamic from 'next/dynamic'
const CalendlyEmbed = dynamic(() => import('@/components/calendly-embed'), {
  ssr: false,
  loading: () => (
    <div className="min-h-[630px] rounded-xl bg-muted animate-pulse border border-border" />
  ),
})
```

**States**:
- Loading: pulsing skeleton div (`animate-pulse bg-muted`) shown while `dynamic` resolves
- Loaded: InlineWidget renders
- Error: fallback link shown (use React `useEffect` + `window.onerror` or a `try/catch` wrapping the import)

---

### `app/loading.tsx` — Global Loading UI

Minimal loading skeleton shown by Next.js during page transitions.

```typescript
export default function Loading() {
  return (
    <div className="max-w-wide mx-auto px-6 py-section">
      <div className="animate-pulse space-y-4">
        <div className="h-10 bg-muted rounded-lg w-2/3" />
        <div className="h-4 bg-muted rounded w-full" />
        <div className="h-4 bg-muted rounded w-5/6" />
      </div>
    </div>
  )
}
```

---

### `app/not-found.tsx` — 404 Page

```typescript
export default function NotFound() {
  return (
    <div className="max-w-narrow mx-auto px-6 py-section-lg text-center">
      <h1 className="text-display-sm font-serif">Página não encontrada</h1>
      <p className="text-body text-muted-foreground mt-4">
        Este caminho não existe — mas outros mundos possíveis sim.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Voltar para o início</Link>
      </Button>
    </div>
  )
}
```

---

## Files to Modify

### `package.json`

Add the following dependencies via `npm install`:

**Production**:
- `rss-parser` — RSS feed parsing for Substack
- `react-calendly` — Calendly InlineWidget
- `@vercel/analytics` — Vercel Web Analytics
- `@vercel/speed-insights` — Core Web Vitals
- `@phosphor-icons/react` — Icon library

**Dev**:
- `@types/rss-parser` (if available) or add `declare module 'rss-parser'` in a `.d.ts` file

**Shadcn/ui components** (install via CLI — these modify `components/ui/` automatically):
```bash
npx shadcn@latest add button input accordion navigation-menu sheet card separator badge label
```

Tailwind plugins (add to `package.json` devDependencies):
- `tailwindcss-animate`
- `@tailwindcss/typography`

---

## Implementation Notes

### Google Fonts Loading Pattern

Use `next/font/google` in `app/layout.tsx` — not `<link>` tags:
```typescript
import { Playfair_Display, Source_Sans_3 } from 'next/font/google'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-sans',
  display: 'swap',
})
```
Apply `className={`${playfair.variable} ${sourceSans.variable} font-sans ...`}` to `<body>`.

### Brand Color Corrections

The Brand Kit is the definitive source. Do NOT use the colors defined in the older sections of the UX Implementation Plan — those contain outdated values. The correct values are:

| Token | Correct Value | Wrong Value (PRD older draft) |
|-------|--------------|-------------------------------|
| musgo (primary) | `#4E6339` | `#5A6B4A` |
| secondary | vinho `#804854` | terra `#6B4C3B` |

Always use CSS variables (`bg-primary`, `text-secondary`, `border-accent`) rather than hardcoded hex values. This ensures dark mode compatibility if ever added.

### Substack Subscribe Endpoint

The undocumented Substack subscribe endpoint is:
```
POST https://{publication}.substack.com/api/v1/free
Content-Type: application/json
Body: { "email": "user@example.com", "first_url": "https://rizomatravessia.com/guia" }
```

This endpoint may change. Wrap all calls in a try/catch. If it fails: show the fallback link to `${SUBSTACK_URL}/subscribe`. Never let a failed POST break the UX.

### Content Split for Blog Inline CTA

The inline CTA is inserted at approximately the 40% mark of the article HTML. Do not split mid-tag. The safest approach is to find the last `</p>` closing tag before the 40% word count position, split there, and insert the CTA component between the two resulting HTML strings.

### Calendly pageSettings Colors

The `pageSettings` in `CalendlyEmbed` use hex values WITHOUT the `#` prefix (Calendly API requirement). They will only take effect if Flávia's Calendly account is on a paid plan. On the free plan, Calendly uses its own default colors — the widget will still function correctly.

### ISR and Substack RSS

The `fetch()` call in `lib/substack.ts` must use `{ next: { revalidate: 3600 } }` to enable ISR caching. Without this option, Next.js 15 will not cache the response and the site will fetch RSS on every request.

### Image Files

Place all images in `/public/images/`. Required images:
- `/public/images/flavia-portrait.jpg` — Flávia's natural portrait (to be provided). Used on `/sobre` (280px wide, `priority`) and `/` Home (200px circular).
- `/public/og-image.jpg` — Default Open Graph image (1200×630px). Used as fallback for all pages without a custom OG.

Use `next/image` with `placeholder="blur"` and `blurDataURL` for all hero images. For the portrait, also pass `priority={true}` since it is the LCP element on both pages.

### Accessibility Checklist

- `lang="pt-BR"` on `<html>` — in `app/layout.tsx`
- Skip link to `#main-content` — first element in `<body>`
- `<header>`, `<nav aria-label>`, `<main id="main-content">`, `<footer>` semantic landmarks — in layout
- All buttons minimum 44px height — use `size="lg"` on Shadcn `<Button>` or add `min-h-[44px]`
- All form inputs have visible `<Label>` — never placeholder-only
- Error messages use `role="alert"` and `aria-live="polite"` — in `EmailCaptureForm`
- All `<Image>` components have descriptive `alt` text — per image spec above
- Focus ring: 3px vinho ring with 2px offset — already defined in `globals.css` `--ring` variable and applied by Shadcn components

---

## Testing Requirements

### Files to Create

#### `__tests__/lib/substack.test.ts`

Test the Substack service module. Use `jest` + `jest-fetch-mock` or `msw` for mocking the RSS feed response.

Test cases:
- `getAllPosts()` returns an empty array when the fetch fails (no throw)
- `getAllPosts()` correctly parses a sample RSS XML response and returns `SubstackPost[]` with all required fields
- Slug extraction correctly strips `/p/` prefix from the Substack link URL
- `getPostBySlug('existing-slug')` returns the matching post
- `getPostBySlug('nonexistent-slug')` returns `null`
- `getRelatedPosts('current-slug', 3)` excludes the current post and returns at most 3 items
- Reading time is calculated as `Math.ceil(wordCount / 200)` and is at least 1

#### `__tests__/components/email-capture-form.test.tsx`

Test the form component. Use `@testing-library/react` + `@testing-library/user-event`.

Test cases:
- Renders input and submit button
- Shows error message when submitting with an invalid email
- Shows loading state while submitting (button text changes to "Enviando...", input disabled)
- Calls `onSuccess()` after a successful POST response (mock fetch to return 200)
- Shows error state when POST returns non-2xx response
- `aria-live="polite"` region updates with error message on validation failure

#### `__tests__/lib/structured-data.test.ts`

Test cases:
- `getProfessionalServiceSchema()` returns an object with `@type: "ProfessionalService"`
- `getArticleSchema(post)` returns an object with `@type: "Article"` and `headline === post.title`

#### `e2e/` (optional, Playwright — add in Phase 4)

- Booking flow: Home → click "Agendar uma sessão" → lands on `/agendar` → Calendly widget present
- Lead magnet flow: Home → click "Baixar guia gratuito" → lands on `/guia` → form visible
- Blog navigation: `/blog` → click article card → lands on `/blog/[slug]` → article content visible

---

## Open Questions for Flávia (Blockers)

These must be resolved before certain files can be fully implemented. Use placeholder values during development.

| ID | Question | Blocks |
|----|----------|--------|
| OQ-1 | What is the exact Calendly scheduling URL? | `NEXT_PUBLIC_CALENDLY_URL` in `.env.local`, `CalendlyEmbed` component |
| OQ-2 | What is the Substack publication URL? | `NEXT_PUBLIC_SUBSTACK_URL`, `lib/substack.ts`, all newsletter links |
| OQ-3 | Is Calendly on Free or Pro plan? | `pageSettings` colors in `CalendlyEmbed` (functional either way) |
| OQ-4 | Portrait photo ready? | `/sobre` hero, Home "Sobre a Flávia" section |
| OQ-5 | Is lead magnet PDF written and designed? | Email delivery trigger via Substack |
| OQ-6 | What are the FAQ answers for `/servicos`? | 5 FAQ items in the Accordion |
| OQ-7 | What payment methods does she accept? | Pricing section copy in `/servicos` |
| OQ-8 | Has domain `rizomatravessia.com` been purchased? | Vercel custom domain, `NEXT_PUBLIC_SITE_URL` |
| OQ-9 | Instagram handle confirmed as `@rizomatravessia`? | Footer, `NEXT_PUBLIC_INSTAGRAM_HANDLE` |
