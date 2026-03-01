# PRD: Rizoma Travessia -- Digital Presence for Esquizoanalista

## Executive Summary

Rizoma Travessia is a complete digital presence for Flavia, a philosopher and esquizoanalista based in Barcelona, targeting Brazilians experiencing identity crisis abroad. The project builds a marketing-optimized website using Next.js 15 (App Router) + Tailwind CSS 4 + Shadcn/ui deployed on Vercel, with Substack as the content and newsletter engine, and Calendly for booking. The website serves as a full-funnel conversion system: attracting organic traffic via SEO blog content, capturing leads through a free guide (lead magnet), nurturing via email sequences, and converting visitors into 50 EUR/session esquizoanalise bookings.

## Research Metadata

- **Date**: 2026-02-28
- **Feature Request**: Build complete digital presence (website + funnel) for Rizoma Travessia from scratch
- **Source Documents**: UX Implementation Plan (`02. UX Strategy/ux-implementation-plan.md`), Funnel Strategy (`01. Funnel/funnel-strategy.md`)
- **Next Step**: Product Manager Specification Phase (file-by-file implementation spec)

---

## 1. Product Overview

### What We Are Building

A static-first, SEO-optimized marketing website with 8 pages that functions as a complete sales funnel -- from awareness (blog, SEO) through consideration (about, services) to conversion (booking). The site pulls blog content dynamically from Substack via RSS and embeds Calendly for appointment scheduling.

### For Whom

Brazilian individuals (primarily women, 25-45) living abroad or in transition who are experiencing identity crises, disconnection, and dissatisfaction with conventional therapy. They feel they "don't belong anywhere" and are searching for a therapist who speaks their language -- literally (Portuguese) and philosophically (non-pathologizing, anti-colonial approach).

### Why

Flavia is starting from zero -- no audience, no email list, no brand recognition. She occupies a unique niche (esquizoanalise for Brazilians abroad) with zero direct competitors in that positioning. The website needs to:

1. Establish authority and trust for a completely new practitioner
2. Capture leads and build an email list from scratch
3. Convert visitors into 50 EUR/session bookings
4. Rank for key SEO terms in Portuguese to capture organic search traffic

### Core Value Proposition

> "Ajudo brasileiros que estao em crise em suas relacoes pessoais e com o mundo a inventarem modos de vida e relacoes mais potentes atraves do olhar da esquizoanalise."

**Competitive differentiator**: Every competitor offers conventional clinical psychology. Flavia offers esquizoanalise -- a non-pathologizing, creative, counter-colonial approach. She does not ask "how do you adapt?" but "what other worlds can you invent?"

---

## 2. Goals and Success Metrics

### Primary Business Goal

Generate 8-12 session bookings per month within 6 months of launch, starting from zero audience.

### Success Metrics

| Metric | Target (6 months) | Measurement Tool |
|--------|-------------------|------------------|
| Substack/Newsletter subscribers | 500+ | Substack dashboard |
| Lead magnet conversion rate | >25% of landing page visitors | Vercel Analytics + UTM |
| Email open rate | >45% | Substack analytics |
| Monthly session bookings | 8-12 sessions/month | Calendly analytics |
| SEO position for primary keyword | Top 20 in 6 months | Google Search Console |
| Average time on services page | >3 minutes | Vercel Analytics |
| Core Web Vitals | Green on all metrics | PageSpeed Insights |

### Phase-Based Goals

- **Week 2**: Lead magnet conversion rate baseline. If <15%, revise copy and /guia layout.
- **Week 4**: Email open rates. If <30%, revise subject lines.
- **Month 2**: SEO indexation check. If not indexed, revise meta tags and structured data.
- **Month 3**: First cycle of testimonials for social proof.

---

## 3. User Personas

### Primary Persona: "Ana" -- Brazilian Woman Abroad in Crisis

**Demographics**: Woman, 28-42, Brazilian, living in Europe (Spain, Portugal, Germany, UK) or the US. Middle class. College-educated. Speaks Portuguese natively, functional in local language.

**Psychographics**:
- Feels she doesn't belong anywhere -- neither in Brazil nor in her new country
- Has tried conventional therapy but felt it wanted to "fix" her to fit into a box she never belonged in
- Experiences identity crisis tied to migration, relationships, and a sense of displacement
- Searches in Portuguese for help -- wants someone who understands her cultural and linguistic context
- Values authenticity over credentials, connection over clinical distance

**Emotional Language** (directly from audience research):
- "Me sinto estranha em todos os lugares -- nao me reconheco mais no Brasil, mas tambem nao sou daqui."
- "Tentei terapia mas parece que o terapeuta quer me 'consertar' para encaixar numa caixa que eu nunca coube."
- "Preciso de alguem que fale minha lingua -- nao so o portugues, mas meu jeito de ver o mundo."
- "Minha vida mudou mas eu nao sei quem sou nessa vida nova."

**Journey**:
1. Searches Google for "terapeuta online para brasileiros no exterior" or "o que e esquizoanalise"
2. Lands on blog article or home page
3. Reads content, feels "seen" by the language
4. Downloads the free guide (lead magnet) or explores the About page
5. Receives email sequence building trust
6. Visits services page, resolves objections
7. Books a session via Calendly

### Secondary Persona: "Mariana" -- Brazilian in Brazil Seeking Alternative Therapy

**Demographics**: Woman, 25-38, in Brazil, exploring non-conventional therapeutic approaches.

**Context**: Dissatisfied with conventional psicoanalise or cognitive-behavioral therapy. Found esquizoanalise through academic or cultural content. Open to online sessions. Searches for "esquizoanalista online" or "o que e esquizoanalise".

---

## 4. User Stories

### Navigation and Global Experience

| ID | User Story | Acceptance Criteria |
|----|-----------|-------------------|
| US-01 | As a visitor, I want to navigate between pages easily so I can explore the site | Desktop: horizontal nav with 4 links + CTA button. Mobile: hamburger menu with Sheet drawer. Active page indicated visually. |
| US-02 | As a mobile visitor, I want quick access to booking at all times | Sticky CTA bar ("Agendar Sessao") fixed at bottom of mobile viewport, appears after 300px scroll |
| US-03 | As a screen reader user, I want the site to be accessible | Skip link, semantic landmarks (header/nav/main/footer), lang="pt-BR", WCAG 2.1 AA contrast, 44px minimum touch targets |

### Home Page (/)

| ID | User Story | Acceptance Criteria |
|----|-----------|-------------------|
| US-04 | As a first-time visitor, I want to immediately understand if this service is for me | Hero with poetic headline + descriptive subtitle within 5 seconds. "Voce se reconhece?" section mirrors audience language in 2x2 card grid |
| US-05 | As an interested visitor, I want to download a free guide to learn more before committing | Lead magnet section with single email field, submit button, trust microcopy. Redirects to /obrigado on success |
| US-06 | As a warm visitor (from Instagram), I want to book a session directly | Primary CTA "Agendar uma sessao" in hero section linking to /agendar |

### About Page (/sobre)

| ID | User Story | Acceptance Criteria |
|----|-----------|-------------------|
| US-07 | As a curious visitor, I want to know who Flavia is and why I should trust her | Hero with natural portrait photo + narrative bio. "Minha travessia" storytelling section. Formation listed factually but subordinate to narrative |
| US-08 | As someone unfamiliar with esquizoanalise, I want to understand how it differs from regular therapy | Visual comparison block: "Terapia convencional" vs "Esquizoanalise" with contrasting questions/approaches |

### Services / Sales Page (/servicos)

| ID | User Story | Acceptance Criteria |
|----|-----------|-------------------|
| US-09 | As a potential client, I want to understand exactly what I'm getting and how it works | "Para quem e" section using audience language, "Como funciona" 3-step visual sequence, "O que esperar / Nao esperar" two-column comparison |
| US-10 | As a price-sensitive visitor, I want to see the cost clearly before deciding | Pricing section with large display "50 EUR", "por sessao", payment methods, "sessoes avulsas -- sem pacotes obrigatorios" |
| US-11 | As a hesitant visitor, I want my concerns addressed | FAQ section using Shadcn Accordion with 5+ common questions. CTA appears 3 times (hero, pricing, final) |

### Blog Listing (/blog)

| ID | User Story | Acceptance Criteria |
|----|-----------|-------------------|
| US-12 | As a visitor, I want to browse Flavia's articles to evaluate her expertise | 3-column grid of article cards (date, title, excerpt, "Ler" link). Data from Substack RSS via ISR (revalidate 3600s) |
| US-13 | As an engaged blog reader, I want to subscribe to the newsletter | CTA section at bottom with link to Substack subscription |

### Blog Article (/blog/[slug])

| ID | User Story | Acceptance Criteria |
|----|-----------|-------------------|
| US-14 | As a reader arriving from Google, I want to read the full article in a comfortable layout | Content rendered in 720px max-width with Tailwind Typography (prose), serif headings, proper H2/H3 hierarchy |
| US-15 | As an engaged reader, I want to go deeper into the topic | Inline CTA at ~40% of article for lead magnet download. Post-article CTA with booking + "Conhecer mais" links |
| US-16 | As a reader who finished an article, I want to find related content | "Continue lendo" section with 3 related article cards |

### Lead Magnet Page (/guia)

| ID | User Story | Acceptance Criteria |
|----|-----------|-------------------|
| US-17 | As a visitor who saw the free guide offer, I want to download it quickly | Focused page with reduced nav (logo + home only). Single email field. Preview of 3 guide points. Trust microcopy |
| US-18 | As someone cautious about spam, I want reassurance before giving my email | "Sem spam. Cancele quando quiser." microcopy. Clear explanation of what they will receive |

### Thank You Page (/obrigado)

| ID | User Story | Acceptance Criteria |
|----|-----------|-------------------|
| US-19 | As someone who just signed up, I want confirmation and next steps | "Pronto. O guia esta a caminho." heading. Spam folder instructions. CTAs: "Conhecer a Flavia" (primary) + "Agendar uma sessao" (secondary) |

### Booking Page (/agendar)

| ID | User Story | Acceptance Criteria |
|----|-----------|-------------------|
| US-20 | As a decided visitor, I want to book a session quickly and without leaving the site | Calendly InlineWidget embedded in page. Quick-reference info sidebar (50min, online via Meet, 50EUR, payment after booking). Fallback link if widget fails to load |

---

## 5. Feature Requirements

### 5.1 Home / SEO Landing Page

**Route**: `app/page.tsx`
**Rendering**: SSG (Static Site Generation)
**Primary keyword**: "terapeuta online para brasileiros no exterior"

**Sections (top to bottom)**:

1. **Hero Section**
   - Max-width: 800px, centered, padding 96px 24px
   - Display heading (serif): "Voce nao precisa se encaixar. Precisa inventar outros mundos possiveis."
   - Subtitle (body-lg, sans): "Esquizoanalise online para brasileiros que estao em crise com o mundo -- e consigo mesmos."
   - Dual CTA: Primary button "Agendar uma sessao" + secondary text link "Baixar guia gratuito"

2. **"Voce se reconhece?" Section**
   - Max-width: 960px, padding 64px 24px
   - Heading-lg: "Voce se reconhece?"
   - 2x2 grid of quote cards using real audience language (4 quotes from funnel research)
   - Each card: bordered, with italic text, subtle background

3. **"O que e diferente" Section**
   - Max-width: 800px, padding 64px 24px
   - Heading-lg: "Isso nao e terapia convencional."
   - 3-4 short paragraphs explaining esquizoanalise differentiator
   - Text link: "Saiba mais sobre o metodo" -> /sobre

4. **Lead Magnet Section**
   - Max-width: 640px, padding 64px 24px, background: creme-light
   - Heading-md: "3 perguntas que podem mudar como voce entende sua crise"
   - Description text
   - Single email input field + submit button "Quero receber o guia"
   - Microcopy: "Sem spam. Apenas conteudo que importa."
   - Submit action: POST to Substack subscribe endpoint or embed
   - Success: redirect to /obrigado
   - Error: inline validation "Por favor, insira um e-mail valido"

5. **"Sobre a Flavia" Section**
   - Max-width: 960px, padding 64px 24px
   - Photo (200px, next/image with blur placeholder) + text side-by-side
   - Heading-md: "Flavia"
   - Brief bio (3 lines), formation in 1 line
   - Text link: "Conheca minha historia" -> /sobre

6. **Footer** (global component)

**Responsive behavior (mobile < 768px)**:
- Hero: padding 48px 16px
- Quote grid: 1 column stack
- "Sobre Flavia": photo above text (vertical stack)
- Lead magnet form: full-width
- Sticky CTA bar at bottom (56px height) visible after 300px scroll

### 5.2 About Page (/sobre)

**Route**: `app/sobre/page.tsx`
**Rendering**: SSG

**Sections**:

1. **Personal Hero**
   - Max-width: 800px, padding 64px 24px
   - Portrait photo (280px, natural, non-corporate) via next/image with priority + blur placeholder
   - Display: "Flavia"
   - Heading-lg: "Filosofa. Esquizoanalista. Inventora de mundos possiveis."
   - Opening paragraph: who she is, where she comes from, why Barcelona, what moves her

2. **"Minha travessia" Section**
   - Max-width: 720px, padding 64px 24px
   - Heading-lg: "Minha travessia"
   - 3-5 narrative paragraphs. Storytelling, not resume. The reader should see themselves reflected.
   - Personal turning point: moment she understood conventional therapy was not enough.

3. **Method Section**
   - Max-width: 720px, padding 64px 24px
   - Heading-lg: "O que e esquizoanalise?"
   - Accessible (non-academic) explanation focused on what the client feels in practice
   - Visual comparison block (not a table):
     - "Terapia convencional": "Pergunta: o que ha de errado com voce?"
     - "Esquizoanalise": "Pergunta: que outros mundos voce pode inventar?"

4. **Formation Section**
   - Max-width: 720px, padding 48px 24px
   - Heading-md: "Formacao e percurso"
   - Simple list or inline format. Factual, trustworthy, not boastful.

5. **CTA Section**
   - Max-width: 640px, centered, padding 64px 24px, background: creme-light
   - Heading-md: "Se algo aqui ressoou, vamos conversar."
   - Body: "Uma sessao nao e compromisso -- e um encontro."
   - Button: "Agendar uma sessao" -> /agendar

**Responsive**: Photo above text on mobile. Comparison block stacks vertically.

### 5.3 Services / Sales Page (/servicos)

**Route**: `app/servicos/page.tsx`
**Rendering**: SSG
**Layout**: Long-form sales page with multiple CTAs

**Sections**:

1. **Offer Hero**
   - Display: "Sessao Individual de Esquizoanalise"
   - Heading-lg: "Um espaco para inventar outros modos de existir -- com alguem que fala a sua lingua."
   - Body: "Online (Brasil e exterior) ou presencial (Barcelona). Em portugues."
   - Button: "Agendar minha sessao -- 50 EUR" -> /agendar

2. **"Para quem e" Section**
   - Heading-lg: "Para quem e este trabalho"
   - List with arrow icons (not generic bullets), using audience language directly:
     - "Voce sente que nao pertence..."
     - "A terapia convencional parece querer te 'consertar'..."
     - "Voce quer entender seus padroes sem ficar presa no mesmo looping..."
     - "Precisa de alguem que entenda o que e ser brasileira longe do Brasil..."
     - "Quer inventar modos de vida mais potentes..."

3. **"Como funciona" Section**
   - 3-step numbered sequence with large numbers:
     - 1. "Voce agenda um horario" (via Calendly)
     - 2. "Nos encontramos online (ou presencial)" (~50 min via Google Meet)
     - 3. "Comecamos a cartografar juntas" (no ready-made model)

4. **"O que esperar" Section**
   - Two columns: "Espere" vs "Nao espere"
   - Espere: Escuta profunda, Perguntas que deslocam, Espaco para inventar, Portugues do Brasil
   - Nao espere: Diagnosticos, Receitas prontas, "Consertos", Adaptacao forcada, Looping no sintoma

5. **Investment Section**
   - Background: creme-light, centered
   - Heading-lg: "Investimento"
   - Display (large): "50 EUR" + "por sessao"
   - Body-sm: "Pagamento via transferencia bancaria ou PIX. Sessoes avulsas -- sem pacotes obrigatorios."
   - Button: "Agendar minha sessao"

6. **FAQ Section**
   - Heading-lg: "Perguntas frequentes"
   - Shadcn Accordion (type="single", collapsible)
   - Questions:
     - "Preciso ter experiencia com terapia?"
     - "Qual a diferenca entre esquizoanalise e psicanalise?"
     - "Posso agendar de qualquer pais?"
     - "E se eu nao souber o que falar?"
     - "Como funciona o pagamento?"

7. **Final CTA Section**
   - Heading-md: "Pronta para comecar?"
   - Body: "Se voce chegou ate aqui, talvez esse encontro ja esteja acontecendo."
   - Button: "Agendar minha sessao"

**Responsive**: All sections stack vertically. Buttons full-width. FAQ accordions full-width with 44px+ touch targets. Sticky CTA bar on mobile.

### 5.4 Blog Listing (/blog)

**Route**: `app/blog/page.tsx`
**Rendering**: ISR (revalidate: 3600 -- 1 hour)
**Data Source**: Substack RSS feed parsed via `substack-feed-api`

**Sections**:

1. **Blog Header**
   - Display: "Blog"
   - Body: "Reflexoes, cartografias e perguntas que deslocam. Conteudo da Flavia via Substack."

2. **Article Grid**
   - Max-width: 960px
   - 3-column grid (desktop), 1-column (mobile), gap 24px
   - Each card: date (caption), title (heading-sm), excerpt (body-sm), "Ler" link
   - Cards link to /blog/[slug]
   - No manual pagination -- all articles loaded via ISR

3. **Newsletter CTA**
   - Background: creme-light
   - Heading-md: "Receba conteudos como esses"
   - Body-sm: "Assine a newsletter da Flavia no Substack."
   - Button: "Assinar newsletter" -> external link to Substack subscribe page

**Data requirements**:
- Fetch RSS from `rizomatravessia.substack.com/feed`
- Parse: title, description (excerpt), pubDate, link, content:encoded
- Generate slugs from Substack link path (`/p/nome-do-post` -> `nome-do-post`)
- Fallback: If RSS fails, show message "Visite nosso blog no Substack" with direct link

### 5.5 Blog Article (/blog/[slug])

**Route**: `app/blog/[slug]/page.tsx`
**Rendering**: ISR with fallback (generateStaticParams + fallback)
**Data Source**: Individual post from RSS feed matched by slug

**Sections**:

1. **Article Header**
   - Max-width: 720px, centered
   - Caption: "BLOG / [publication date]"
   - Display: Post title
   - Caption: "Por Flavia . [X] minutos de leitura" (estimated from word count)

2. **Article Body**
   - Max-width: 720px
   - HTML content from Substack `content:encoded`, rendered with Tailwind Typography (@tailwindcss/typography) `prose` class
   - Custom prose styles: serif headings, ocre blockquote borders, terra-colored links
   - H2/H3 hierarchy for SEO and scannability

3. **Inline CTA** (inserted at ~40% of article)
   - Max-width: 560px, padding 32px, background creme-light, rounded
   - Heading-sm: "Quer ir mais fundo?"
   - Body-sm + email input + "Baixar gratis" button
   - Same lead magnet subscription form

4. **Post-Article CTA**
   - Max-width: 720px, centered
   - Heading-md: "Se este texto ressoou..."
   - Dual CTA: button "Agendar sessao" + link "Conhecer mais"

5. **Related Articles**
   - Max-width: 960px
   - Heading-md: "Continue lendo"
   - 3-column grid of other article cards (up to 3, from same RSS feed)

**Dynamic SEO metadata**:
```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)
  return {
    title: `${post.title} | Rizoma Travessia`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.pubDate,
    },
  }
}
```

**States**: Default (article loaded), loading/fallback (skeleton), inline CTA form states (empty, filling, error, success), related articles (<3 articles: show what exists).

### 5.6 Lead Magnet Capture Page (/guia)

**Route**: `app/guia/page.tsx`
**Rendering**: SSG

**Layout**: Focused conversion page -- reduced navigation (logo + home link only).

**Content**:
- Max-width: 560px, centered, padding 96px 24px
- Tag (badge): "GUIA GRATUITO"
- Display heading: "3 perguntas que podem mudar como voce entende sua crise"
- Body: Description of the guide and its value
- Separator
- Heading-sm: "O que voce vai encontrar:"
- 3 bullet points describing each question in the guide
- Separator
- Email input + button "Quero receber o guia gratis"
- Caption: "Ao se cadastrar, voce recebe o guia + conteudos da Flavia via e-mail. Sem spam. Cancele quando quiser."

**Form behavior**:
- Submit: POST to Substack subscribe endpoint (client-side fetch)
- States: default (empty), filling, loading (spinner + "Enviando..."), error ("Por favor, insira um e-mail valido"), success (redirect to /obrigado)
- Validation: email format check on client-side before submit

### 5.7 Thank You Page (/obrigado)

**Route**: `app/obrigado/page.tsx`
**Rendering**: SSG

**Content**:
- Full navigation restored (user is now in the ecosystem)
- Max-width: 640px, centered, padding 96px 24px
- Heading-lg: "Pronto. O guia esta a caminho."
- Body: "Enviamos o mini-guia para o seu e-mail. Se nao aparecer em alguns minutos, verifique a pasta de spam ou promocoes."
- Separator
- Heading-md: "Enquanto isso..."
- Body: "Que tal conhecer o trabalho da Flavia?"
- Button: "Conhecer a Flavia" -> /sobre
- Link: "Ou agendar uma sessao" -> /agendar

### 5.8 Booking Page (/agendar)

**Route**: `app/agendar/page.tsx`
**Rendering**: SSG (Calendly loads client-side)

**Layout**: 2-column on desktop (info sidebar + Calendly embed)

**Left column (280px)**:
- Heading-sm: "Como funciona"
- Bullet list: Sessao de ~50min, Online via Meet, Investimento: 50 EUR/sessao, Pagamento apos agendamento
- Separator
- Heading-sm: "Duvidas?"
- Body-sm: "Escreva para contato@rizomatravessia.com"

**Right column (fluid)**:
- Calendly InlineWidget embed via `react-calendly`
- Min-height: 600px (desktop), 700px (mobile)
- Custom page settings: backgroundColor F5F0E8 (creme), primaryColor 5A6B4A (musgo), textColor 2D2A26

**States**: Calendly loading (skeleton/spinner), Calendly loaded (functional widget), Calendly error (fallback link: "Se o calendario nao carregar, acesse diretamente: [Calendly direct link]")

**Responsive**: Stack vertically on mobile (info above, Calendly below, full-width).

**Important**: The Calendly component must be wrapped in a client component with dynamic import (ssr: false) because it requires browser DOM.

### 5.9 Navigation Component

**Desktop**:
- Shadcn `NavigationMenu`
- Logo "RIZOMA TRAVESSIA" left-aligned -> link to /
- 4 links centered: Inicio, Sobre, Servicos, Blog
- CTA button right-aligned: "Agendar Sessao" (primary button style, musgo background)
- Active page: underline or weight differentiation

**Mobile (<768px)**:
- Hamburger icon triggers Shadcn `Sheet` (drawer from right)
- Sheet contains all nav links + CTA
- Sticky CTA bar at bottom of viewport: "Agendar Sessao" button (56px height, full-width)
- Appears after 300px scroll

### 5.10 Footer Component

**Global** (all pages):
- Padding: 48px 24px, background: dark earth tone
- Content:
  - "RIZOMA TRAVESSIA"
  - "Flavia -- Esquizoanalista | Barcelona"
  - "Instagram: @rizomatravessia"
  - "E-mail: contato@rizomatravessia.com"
  - Copyright: "2026 Rizoma Travessia"

### 5.11 Newsletter Subscription Integration

**Three implementation tiers** (in order of preference per context):

1. **Substack embed iframe** (Home + Blog pages): Simplest. Embed Substack subscription form inside a styled wrapper.
2. **Direct POST** (/guia page): Submit to `rizomatravessia.substack.com/api/v1/free` via client-side fetch for a more integrated experience.
3. **External redirect** (fallback): Button linking to `rizomatravessia.substack.com/subscribe` in new tab.

### 5.12 Substack RSS to Blog Integration

**Architecture**:
```
Substack (rizomatravessia.substack.com)
  -> publishes post
  -> RSS Feed (rizomatravessia.substack.com/feed)
  -> fetch + parse (substack-feed-api or rss-parser)
  -> Next.js ISR (revalidate: 3600)
  -> /blog (listing) = cards with title, excerpt, date
  -> /blog/[slug] (article) = full HTML content styled with prose
```

**Package**: `substack-feed-api` (npm) or `rss-parser` as alternative
- Node.js 20.x+ required for substack-feed-api
- Import: `import { getSubstackFeed } from 'substack-feed-api'`
- Returns: title, description, link, pubDate, content (HTML)

**Slug generation**: Extract from Substack link path (`/p/nome-do-post` -> slug: `nome-do-post`)

**Fallback**: If RSS fetch fails at build/revalidation time, show static message directing to Substack directly.

### 5.13 Calendly Embed Integration

**Package**: `react-calendly` (npm)
**Component**: `InlineWidget` from `react-calendly`

```tsx
// Must be a client component ('use client') or dynamically imported with ssr: false
import { InlineWidget } from 'react-calendly'

<InlineWidget
  url="https://calendly.com/flavia-rizomatravessia"
  styles={{ minWidth: '320px', height: '630px' }}
  pageSettings={{
    backgroundColor: 'F5F0E8',
    primaryColor: '5A6B4A',
    textColor: '2D2A26',
  }}
/>
```

**Key considerations**:
- Calendly requires browser DOM; must use `'use client'` directive or dynamic import with `ssr: false`
- Custom pageSettings colors require Calendly Pro plan to take effect
- Fallback: direct link to Calendly scheduling page if widget fails to load
- Optional: `useCalendlyEventListener` hook for tracking scheduled events

### 5.14 SEO Infrastructure

**Sitemap** (`sitemap.xml`):
- Generated via `next-sitemap` package or App Router `generateSitemap()` function
- Must include all static routes + dynamic blog post routes from RSS

**Robots** (`robots.txt`):
- Generated via Next.js metadata API
- Content: `Allow: /` with sitemap reference

**JSON-LD Structured Data** (per page):
- **Home**: `ProfessionalService` schema with `Person` provider
- **About**: `Person` schema with jobTitle, description, address
- **Services**: `Service` schema with offers (price: 50 EUR)
- **Blog listing**: `Blog` schema
- **Blog article**: `Article` schema with author, datePublished, headline
- Implementation: `<script type="application/ld+json">` tag rendered in Server Components via `dangerouslySetInnerHTML` with `JSON.stringify()`

**Meta tags** (per page via `generateMetadata` or static `metadata` export):
- title (unique per page, using title.template pattern)
- description (unique per page)
- canonical URL
- og:title, og:description, og:type, og:image
- twitter:card, twitter:title, twitter:description

**OG Images**: Per-page Open Graph images for social sharing. Can use Next.js ImageResponse API or static images.

---

## 6. Design Requirements

### 6.1 Color Palette

Extracted from Flavia's watercolor artwork series. Palette: warm parchment, botanical greens, wine/berry, golden ochre, and dusty mauve. Defined in the official Brand Kit (`04. Brand/files/`).

**IMPORTANT**: The brand kit files (`globals.css`, `tailwind.config.js`, `components.json`) in `04. Brand/files/` are the source of truth for all design tokens. Use them directly during implementation.

**Core Colors:**

| Token | Name | Hex | HSL (CSS Variable) | Usage |
|-------|------|-----|--------------------| ------|
| `--background` | pergaminho | #F5F0E6 | 38 33% 93% | Page backgrounds -- warm parchment |
| `--foreground` | carvao | #2D2922 | 30 12% 15% | Primary text -- deep warm charcoal |
| `--card` | creme | #FAF7F1 | 38 40% 96% | Card backgrounds, highlighted sections |
| `--primary` | musgo | #4E6339 | 100 22% 33% | Primary buttons, CTA -- deep botanical green |
| `--secondary` | vinho | #804854 | 348 32% 38% | Secondary buttons, focus rings, links -- wine berry |
| `--accent` | ocre | #C99A3E | 38 58% 52% | Decorative elements, blockquote borders, badges |
| `--muted` | areia | #E0D8CB | 33 22% 86% | Subtle backgrounds, muted areas |
| `--muted-foreground` | | #635B51 | 30 10% 38% | Secondary text, captions |
| `--border` | borda | #D4CBC0 | 33 18% 80% | Borders, input borders |
| `--destructive` | terra-vermelha | #A0453E | 5 44% 44% | Error states |
| `--ring` | | #804854 | 348 32% 38% | Focus rings (matches secondary/vinho) |

**Extended Brand Palette** (unique to this brand, not standard Shadcn):

| Token | Name | Hex | HSL | Usage |
|-------|------|-----|-----|-------|
| `--mauve` | malva | #9B7EA5 | 280 18% 58% | Dusty lavender -- from purple watercolor fields |
| `--sage` | salvia | #ABB9A0 | 110 14% 72% | Soft sage -- muted green for subtle backgrounds |
| `--rosa` | rosa-seco | #C4A0AA | 345 30% 72% | Dusty rose -- delicate pink from watercolor bleeds |

All color combinations pass WCAG 2.1 AA contrast requirements. Dark mode tokens are also defined in the brand kit globals.css.

### 6.2 Typography

**Fonts** (Google Fonts, variable, cost: free):
- **Serif (headings)**: Playfair Display -- elegant, organic, with personality
- **Sans-serif (body/interface)**: Source Sans 3 -- humanist, legible, not cold

**Type Scale**:

| Token | Size | Line Height | Weight | Font | Usage |
|-------|------|-------------|--------|------|-------|
| `display` | 2.5rem (40px) | 1.2 | 700 | serif | Page heroes |
| `display-sm` | 2rem (32px) | 1.25 | 700 | serif | Secondary heroes |
| `heading-lg` | 1.75rem (28px) | 1.3 | 600 | serif | Section headings |
| `heading-md` | 1.375rem (22px) | 1.35 | 600 | serif | Subsection headings |
| `heading-sm` | 1.125rem (18px) | 1.4 | 600 | serif | Card/component headings |
| `body-lg` | 1.125rem (18px) | 1.6 | 400 | sans | Hero subtitles |
| `body` | 1rem (16px) | 1.6 | 400 | sans | Body text |
| `body-sm` | 0.875rem (14px) | 1.5 | 400 | sans | Secondary body |
| `caption` | 0.75rem (12px) | 1.4 | 400 | sans | Dates, labels, microcopy |

### 6.3 Spacing and Layout

- Base grid: 8px (Tailwind default spacing scale)
- Max-widths: `narrow` 560px (forms/landing), `content` 720px (reading text), `hero` 800px (hero sections), `wide` 960px (grids/cards)
- Border radius base (`--radius`): **0.625rem (10px)** -- softer, more organic feel per brand kit
- Shadows: `soft` (0 1px 4px), `card` (0 2px 12px), `elevated` (0 8px 24px) -- all using rgba(45,41,34) for warm tone

### 6.4 Component Inventory (Shadcn/ui)

| Component | Usage |
|-----------|-------|
| `Button` | CTAs (primary: musgo, secondary: vinho, ghost: border outline, link variant) |
| `Input` | Email fields in lead magnet forms |
| `Accordion` | FAQ on services page |
| `NavigationMenu` | Desktop navigation |
| `Sheet` | Mobile drawer menu |
| `Card` | Article cards, quote cards |
| `Separator` | Section dividers |
| `Badge` | Tags like "GUIA GRATUITO" |

### 6.5 Blog Content Styling (Prose)

Tailwind Typography plugin (`@tailwindcss/typography`) customized with brand tokens. Full prose overrides are defined in the brand kit `globals.css`.
- Body: #2D2922 (carvao), max-width 720px, line-height 1.7
- Headings: serif font (Playfair Display), weight 600
- Links: #804854 (vinho), underlined with ochre underline-color, hover: #4E6339 (musgo)
- Blockquote borders: #C99A3E (ocre), 3px left border, italic style
- Bullets: ocre accent color
- H2/H3/H4: serif font-family via `var(--font-serif)`

### 6.6 Accessibility (WCAG 2.1 AA)

| Requirement | Implementation |
|-------------|---------------|
| Contrast | Minimum 4.5:1 body, 3:1 large text (all verified) |
| Keyboard navigation | Shadcn built-in focus management. All elements focable via Tab. |
| Focus states | 3px ring in vinho color (`--ring: 348 32% 38%`) with 2px offset |
| Form labels | Shadcn Label + Input associated. Never placeholder-only. |
| Error messages | `aria-live="polite"`, descriptive text |
| Touch targets | Minimum 44x44px. Buttons min-h-[48px]. |
| Alt text | Descriptive alt on all images. Decorative: alt="" |
| Landmarks | `<header>`, `<nav>`, `<main>`, `<footer>` in layout.tsx |
| Language | `<html lang="pt-BR">` |
| Skip link | First focusable element: "Ir para o conteudo" -> #main-content |

### 6.7 Creative Direction

**Mood**: Organic, earthy, poetic, warm. Inspired by movements, rhizomes, crossings. Like roots moving under earth. Like water finding its path between rocks.

**Visual keywords**: Organic (not geometric), earthy (not clinical), fluid (not rigid), welcoming (not cold), poetic (not corporate), simple (not sterile minimalist).

**Anti-references (what NOT to do)**:
- Clinical blue / hospital white / office aesthetics
- Generic "mental health" iconography (gears in heads, brains, neurons)
- Stock photos of smiling people on sofas
- Corporate / SaaS dashboard layouts
- Vibrant gradients or neon
- Flat/cartoon illustrations
- Carousels or automatic sliders

**Suggested graphic elements**:
- Organic separators: subtle curved lines or Shadcn Separator with low opacity in areia color
- Icons: Phosphor Icons (regular or duotone style) -- organic, not geometric
- Subtle background pattern: paper/linen texture at ~5% opacity on creme background
- Photography: warm tones, natural light, movement/crossing. Never: office, cold filter.

---

## 7. Technical Requirements

### 7.0 Brand Kit Files (Source of Truth)

The official brand kit lives at `04. Brand/files/` and contains production-ready configuration files:

| File | Purpose |
|------|---------|
| `globals.css` | Complete CSS variables for light + dark mode, prose overrides |
| `tailwind.config.js` | Full Tailwind config with colors, typography scale, shadows, animations, max-widths |
| `components.json` | Shadcn/ui configuration (style: default, baseColor: stone, RSC: true) |
| `kit-manifest.json` | Documentation of all tokens, sources, and design decisions |
| `preview.html` | Standalone HTML preview of the entire design system |

**These files should be used directly** during project setup. Copy `globals.css` to `app/globals.css`, `tailwind.config.js` to project root, and `components.json` to project root. The brand kit also includes reference artwork in `04. Brand/References/` showing the watercolor art that inspired the palette.

### 7.1 Technology Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | Next.js | 15 (App Router) | SSG, ISR, routing, SEO, image optimization |
| UI Library | React | 19 | Component rendering |
| Styling | Tailwind CSS | 4 | Utility-first CSS, design system tokens |
| Components | Shadcn/ui | Latest | Pre-built accessible components |
| Typography | @tailwindcss/typography | Latest | Prose styling for blog content |
| Hosting | Vercel | Hobby (free) | Deploy, CDN, custom domain, auto HTTPS |
| Domain | rizomatravessia.com | -- | ~12 EUR/year (Namecheap/Porkbun) |
| Blog Engine | Substack | -- | Content authoring + email delivery |
| RSS Parsing | substack-feed-api | Latest | Parse Substack RSS into structured data |
| Booking | Calendly | Free tier | Appointment scheduling |
| Calendly SDK | react-calendly | Latest | React wrapper for Calendly embed |
| Fonts | Google Fonts | -- | Playfair Display + Source Sans 3 |
| Analytics | @vercel/analytics | Latest | Web Vitals, pageviews, referrers |
| Speed Insights | @vercel/speed-insights | Latest | Core Web Vitals monitoring |
| SEO | Google Search Console | -- | Indexation, keyword monitoring |
| Icons | Phosphor Icons | Latest | Organic icon set |

### 7.2 npm Dependencies

**Production**:
- `next` (15.x)
- `react` + `react-dom` (19.x)
- `tailwindcss` (4.x)
- `@tailwindcss/typography`
- `react-calendly`
- `substack-feed-api` (or `rss-parser` as fallback)
- `@vercel/analytics`
- `@vercel/speed-insights`
- `@phosphor-icons/react`

**Shadcn/ui components** (installed via CLI, not npm):
- button, input, accordion, navigation-menu, sheet, card, separator, badge, label

**Dev**:
- `typescript`
- `@types/react`
- `@types/node`
- `eslint` + `eslint-config-next`
- `next-sitemap` (for sitemap generation)

### 7.3 Performance Targets

| Metric | Target |
|--------|--------|
| LCP (Largest Contentful Paint) | < 2.5s |
| FID (First Input Delay) | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.1 |
| First Contentful Paint | < 1.8s |
| Time to Interactive | < 3.5s |
| Lighthouse Performance Score | > 90 |

**Performance strategies**:
- SSG for all static pages (home, about, services, guide, thank-you, booking)
- ISR for blog pages (revalidate: 3600s)
- next/image with blur placeholder (LQIP) for all images, WebP/AVIF auto-serving
- Google Fonts loaded via `next/font/google` with `display: 'swap'` and CSS variable injection
- Minimal JavaScript -- no unnecessary client-side interactivity beyond forms and Calendly
- Shadcn components are RSC-compatible where possible

### 7.4 Image Strategy

- All images served via `next/image` component
- Priority flag on hero/LCP images
- Blur placeholder (automatically generated LQIP)
- Source images in high-quality JPEG stored in `/public/images/`
- Next.js automatically serves WebP/AVIF
- Responsive sizes via `sizes` prop for appropriate srcset generation

### 7.5 Rendering Strategy per Route

| Route | Strategy | Revalidation | Reason |
|-------|----------|-------------|--------|
| `/` | SSG | None (build time) | Static content |
| `/sobre` | SSG | None | Static content |
| `/servicos` | SSG | None | Static content |
| `/blog` | ISR | 3600s (1 hour) | Dynamic content from RSS |
| `/blog/[slug]` | ISR + fallback | 3600s | Dynamic content from RSS |
| `/guia` | SSG | None | Static content |
| `/obrigado` | SSG | None | Static content |
| `/agendar` | SSG | None | Calendly loads client-side |

### 7.6 Environment Variables

| Variable | Purpose | Required |
|----------|---------|----------|
| `NEXT_PUBLIC_CALENDLY_URL` | Calendly scheduling URL | Yes |
| `NEXT_PUBLIC_SUBSTACK_URL` | Substack publication URL | Yes |
| `NEXT_PUBLIC_SITE_URL` | Production site URL (for canonical/sitemap) | Yes |
| `NEXT_PUBLIC_INSTAGRAM_HANDLE` | Instagram handle | Yes |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact email address | Yes |

---

## 8. Implementation Phases

### Phase 0 -- Project Setup (Day 1)

| Task | Dependency | Files |
|------|-----------|-------|
| Initialize Next.js 15 with TypeScript + Tailwind | None | Project root |
| Install and configure Shadcn/ui with custom theme | Next.js initialized | `components.json`, `globals.css` |
| Configure Google Fonts (Playfair Display + Source Sans 3) | Shadcn configured | `app/layout.tsx` |
| Set up CSS variables (colors, tokens) | Shadcn configured | `app/globals.css` |
| Create root layout with global metadata | Config complete | `app/layout.tsx` |
| Build base components: Nav, Footer, Button overrides | Layout ready | `components/` |
| Connect GitHub repo to Vercel | Repo exists | Vercel dashboard |
| Point domain rizomatravessia.com | Vercel configured | DNS settings |

### Phase 1 -- Conversion (Weeks 1-2)

**Rationale**: Flavia can start accepting clients immediately. Instagram -> /servicos -> /agendar. No SEO, no blog, no lead magnet yet. Just the conversion machine.

| Priority | Page/Component | Route | Dependency |
|----------|---------------|-------|-----------|
| 1 | Services page | /servicos | Base components |
| 2 | Calendly embed component | component | react-calendly installed |
| 3 | Booking page | /agendar | Calendly embed |
| 4 | About page | /sobre | Flavia's photo |
| 5 | Nav + Footer (global) | layout.tsx | All routes |

### Phase 2 -- Lead Capture (Weeks 3-4)

**Rationale**: With conversion live, now capture leads to build the email list.

| Priority | Page/Component | Route | Dependency |
|----------|---------------|-------|-----------|
| 6 | Lead magnet PDF | Canva/local | Content written |
| 7 | Email capture form component | component | Substack subscribe endpoint |
| 8 | Lead magnet page | /guia | PDF + form |
| 9 | Thank you page | /obrigado | /guia ready |
| 10 | Lead magnet section on Home | / | Form component |
| 11 | Email sequence | Substack | Substack configured |

### Phase 3 -- Organic Traffic (Weeks 5-8)

**Rationale**: SEO takes time to index. Blog and SEO landing page after conversion works ensures organic traffic converts.

| Priority | Page/Component | Route | Dependency |
|----------|---------------|-------|-----------|
| 12 | Blog RSS integration | lib/substack | substack-feed-api |
| 13 | Blog listing page | /blog | RSS working |
| 14 | Blog article page | /blog/[slug] | RSS + prose config |
| 15 | SEO Landing (Home complete) | / | All destination pages |
| 16 | sitemap.xml + robots.txt | infra | Routes ready |
| 17 | JSON-LD structured data | infra | Metadata defined |
| 18 | Instagram hooks | Substack/Canva | Blog content |

### Phase 4 -- Optimization (Continuous, from Week 8)

- Monitor Core Web Vitals via Vercel Analytics
- Monitor indexation and keywords via Google Search Console
- A/B test headlines and CTAs
- Collect testimonials -> add social proof (Testimonials component)
- Additional Substack articles appear automatically in blog
- Preparation for future course "Desaprender o Tempo" (new route /curso)

---

## 9. Out of Scope (v1)

The following are explicitly NOT part of this implementation:

| Item | Reason | Future Phase |
|------|--------|-------------|
| Course platform ("Desaprender o Tempo") | Not yet structured. Future offering. | v2 (Kiwify integration) |
| Payment processing | Sessions paid via bank transfer/PIX outside the site | v2 if needed |
| User accounts / authentication | Not needed for this funnel type | Not planned |
| CMS / admin panel | Flavia writes on Substack. Rodrigo deploys code changes. | Not planned |
| Multi-language support | Portuguese-only audience | Not planned |
| Chat / live support | Email contact is sufficient | v2 if needed |
| Testimonials section | No testimonials yet (starting from zero) | v1.1 (Month 3+) |
| Social proof (number of sessions, clients) | No data yet | v1.1 (Month 3+) |
| Dark mode | Not aligned with brand (warm, earthy aesthetic) | Not planned |
| E-commerce / product sales | No products to sell | Not planned |
| Instagram feed embed | Adds third-party script weight; link is sufficient | Not planned |
| Video sales letter (VSL) | Requires production; not viable Phase 1 | v2 |
| Multi-step lead magnet forms | Single field maximizes conversion at zero-audience stage | v2 if warranted |
| A/B testing infrastructure | Premature optimization before baseline data | Phase 4 |
| Internationalization (i18n) | Single-language site | Not planned |

---

## 10. Open Questions and Risks

### Open Questions

| ID | Question | Impact | Owner | Status |
|----|----------|--------|-------|--------|
| OQ-1 | What is Flavia's exact Calendly URL? | Blocks /agendar implementation | Flavia | Pending |
| OQ-2 | What is the Substack publication name/URL? | Blocks RSS integration and newsletter forms | Flavia | Pending |
| OQ-3 | Is Flavia on Calendly Free or Pro? | Pro required for custom pageSettings colors in embed | Flavia | Pending |
| OQ-4 | Does Flavia have the portrait photo ready? | Blocks /sobre hero and Home "Sobre a Flavia" section | Flavia | Pending |
| OQ-5 | Is the lead magnet PDF written/designed? | Blocks email sequence trigger (Substack delivers the PDF) | Flavia | Pending |
| OQ-6 | What email address for contact? contato@rizomatravessia.com? | Affects footer, /agendar page, potential DNS setup | Flavia/Rodrigo | Pending |
| OQ-7 | What is Flavia's Instagram handle? @rizomatravessia? | Affects footer, Instagram link-in-bio strategy | Flavia | Pending |
| OQ-8 | Has the domain rizomatravessia.com been purchased? | Blocks Vercel custom domain setup | Rodrigo | Pending |
| OQ-9 | What is the exact content for the FAQ answers on /servicos? | Can use placeholder initially, but needs Flavia's input | Flavia | Pending |
| OQ-10 | What payment methods does Flavia accept? (PIX, SEPA transfer, Bizum?) | Affects pricing section copy on /servicos | Flavia | Pending |

### Technical Risks

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Substack RSS feed structure changes | Low | Medium - breaks blog | Use rss-parser as fallback; abstract RSS parsing into a service layer that can be swapped |
| Substack subscribe POST endpoint undocumented/changes | Medium | Medium - breaks lead capture | Tier 1: Substack embed iframe. Tier 3: redirect to Substack. POST is Tier 2 with graceful fallback |
| Calendly widget loading failures | Low | High - blocks conversion | Always show fallback direct link. Test across browsers. |
| react-calendly SSR issues in Next.js 15 | Medium | Medium | Use dynamic import with `ssr: false` or `'use client'` directive |
| substack-feed-api requires Node 20.x+ | Low | Low | Vercel uses Node 20+ by default. Verify runtime version. |
| Calendly Free plan ignores pageSettings colors | High | Low - cosmetic only | Accept default Calendly colors, or Flavia upgrades to Pro |
| SEO results take 3-6 months | Certain | Medium | Expected. Instagram + Substack drive early traffic while SEO ramps up. |
| No audience at launch = very low initial traffic | Certain | Medium | Funnel is designed for this. Lead magnet builds list. Instagram accelerates top-of-funnel. |
| Flavia's Substack content production pace | Medium | Medium - empty blog | Launch with at least 1 anchor article. ISR handles new content automatically. |

### Business Risks

| Risk | Mitigation |
|------|------------|
| 50 EUR price point too high for Brazilian audience in Brazil | Price is competitive for European market. Brazilian audience may need different pricing in future. |
| "Esquizoanalise" term unfamiliar to most people | Blog SEO strategy targets "o que e esquizoanalise" as top-of-funnel content. Home page uses accessible language. |
| Starting from zero audience | Phased approach: conversion first, then capture, then traffic. Instagram + Substack for initial traction. |

---

## Appendix A: User Flow Diagrams

### Primary Flow: Cold Visitor -> Lead Magnet -> Email Nurture -> Session

```
Source (Google SEO / Instagram / Referral)
  -> Home (/) or Blog (/blog/[slug])
  -> Reads content, feels "seen"
  -> Sees lead magnet CTA
  -> /guia (enters email)
  -> /obrigado (confirmation)
  -> Receives PDF via email (Substack automation)
  -> 7-email nurture sequence
  -> Email CTA -> /servicos (reads sales page)
  -> Convinced -> /agendar (books via Calendly)
  -> Session booked
```

### Secondary Flow: Blog -> About -> Services -> Booking

```
Google SEO -> /blog/[slug]
  -> Reads article
  -> CTA "Sobre" -> /sobre
  -> Reads story, builds trust
  -> CTA "Agendar" -> /servicos
  -> Resolves objections
  -> CTA "Agendar" -> /agendar
  -> Calendly -> Session booked
```

### Instagram Flow: Warm Visitor -> Direct Booking

```
Instagram (post/story/bio link) -> / (Home)
  -> Already warmed by content
  -> CTA "Agendar" -> /agendar
  -> Session booked
```

### Drop-off Mitigation Points

| Drop-off Point | Prevention Strategy |
|---------------|-------------------|
| Long article, loses interest | Scannable headings, inline CTA at ~40% of article |
| About page doesn't build trust | Authentic photo, personal narrative, mirrored language |
| Price hesitation on services page | "Sessoes avulsas" (no packages required), FAQ about payment |
| Calendly doesn't load | Fallback direct link, info sidebar with contact email |
| Email goes to spam | Explicit instruction on /obrigado page |

---

## Appendix B: File Structure (Estimated)

```
rizoma-travessia/
├── app/
│   ├── layout.tsx              # Root layout: fonts, metadata, nav, footer, JSON-LD
│   ├── globals.css             # CSS variables, Tailwind base, prose overrides
│   ├── page.tsx                # Home / SEO Landing Page
│   ├── sobre/
│   │   └── page.tsx            # About page
│   ├── servicos/
│   │   └── page.tsx            # Services / Sales page
│   ├── blog/
│   │   ├── page.tsx            # Blog listing (ISR)
│   │   └── [slug]/
│   │       └── page.tsx        # Blog article (ISR)
│   ├── guia/
│   │   └── page.tsx            # Lead magnet capture
│   ├── obrigado/
│   │   └── page.tsx            # Thank you page
│   ├── agendar/
│   │   └── page.tsx            # Booking page
│   ├── sitemap.ts              # Dynamic sitemap generation
│   └── robots.ts               # Robots.txt generation
├── components/
│   ├── ui/                     # Shadcn components (button, input, accordion, etc.)
│   ├── navigation.tsx          # Desktop + mobile nav
│   ├── footer.tsx              # Global footer
│   ├── lead-magnet-form.tsx    # Email capture form (client component)
│   ├── calendly-embed.tsx      # Calendly wrapper (client component)
│   ├── blog-card.tsx           # Article card component
│   ├── section-cta.tsx         # Reusable CTA section block
│   ├── quote-card.tsx          # Audience quote card
│   ├── method-comparison.tsx   # Therapy vs esquizoanalise comparison
│   ├── step-sequence.tsx       # Numbered steps (como funciona)
│   ├── sticky-cta-bar.tsx      # Mobile sticky booking bar
│   └── skip-link.tsx           # Accessibility skip navigation
├── lib/
│   ├── substack.ts             # RSS fetch, parse, slug generation
│   ├── metadata.ts             # Shared metadata helpers
│   └── utils.ts                # General utilities (cn, reading time calc, etc.)
├── public/
│   └── images/                 # Static images (Flavia portrait, OG images)
├── tailwind.config.ts          # Theme tokens, custom colors, typography
├── next.config.ts              # Next.js configuration
├── next-sitemap.config.js      # Sitemap generation config (if using next-sitemap)
├── components.json             # Shadcn/ui configuration
├── tsconfig.json
├── package.json
└── .env.local                  # Environment variables
```

---

## Appendix C: Technology Documentation References

### Next.js 15 (App Router)
- [Metadata and OG Images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) -- Official guide for metadata exports and generateMetadata
- [generateMetadata API Reference](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) -- Full API for dynamic metadata
- [JSON-LD Guide](https://nextjs.org/docs/app/guides/json-ld) -- Official pattern for structured data via script tags

**Key patterns**:
- Use static `metadata` export for pages with fixed content (home, about, services, guide, thank-you, booking)
- Use `generateMetadata` async function only for dynamic pages (blog/[slug])
- Set `metadataBase` in root layout for proper canonical URL resolution
- Use `title.template` pattern in root layout for consistent page titles

### react-calendly
- [npm package](https://www.npmjs.com/package/react-calendly) -- Installation and API docs
- [GitHub repository](https://github.com/tcampb/react-calendly) -- Source and InlineWidget implementation
- [Calendly Help Center](https://help.calendly.com/hc/en-us/articles/31644195810199) -- Official embedding guide

**Key considerations**:
- InlineWidget is the primary component for embedding within a page
- Must be client-side rendered (no SSR) -- use dynamic import or 'use client'
- pageSettings colors only work on Calendly Pro plans
- useCalendlyEventListener for tracking booking events

### Substack RSS Integration
- [substack-feed-api GitHub](https://github.com/rohit1901/substack-feed-api) -- RSS parser specific to Substack
- [rss-parser npm](https://www.npmjs.com/package/rss-parser) -- Generic alternative RSS parser

**Key patterns**:
- RSS feed always at: `[publication].substack.com/feed`
- Returns: title, description, link, pubDate, content:encoded (full HTML)
- Use ISR with revalidate: 3600 to refresh content hourly without rebuild
- Abstract into a service layer (lib/substack.ts) for easy swap if library changes

### Shadcn/ui
- Components needed: Button, Input, Accordion, NavigationMenu, Sheet, Card, Separator, Badge, Label
- Install via CLI: `npx shadcn@latest add [component-name]`
- All components support customization via className props and CSS variables

### Tailwind CSS 4 + Typography Plugin
- @tailwindcss/typography plugin for `prose` class (blog content styling)
- Custom prose overrides for brand typography (serif headings, ocre blockquote borders, terra links)

---

## Appendix D: Cost Summary

| Item | Cost | Frequency |
|------|------|-----------|
| Vercel Hobby | Free | -- |
| Domain rizomatravessia.com | ~12 EUR | Annual |
| Substack | Free | -- |
| Calendly Free | Free | -- |
| Google Fonts | Free | -- |
| npm packages | Free (open source) | -- |
| **Total** | **~12 EUR/year** | |

---

*This PRD is ready for Product Manager specification phase. The next step is to create a file-by-file implementation specification based on the feature requirements, design system tokens, and technical architecture defined above.*
