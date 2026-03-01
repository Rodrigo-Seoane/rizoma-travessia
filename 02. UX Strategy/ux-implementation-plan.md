# Plano de Implementação UX — Rizoma Travessia

**Projeto:** Rizoma Travessia
**Profissional:** Flávia — Filósofa, Esquizoanalista, Esquizodramatista, Analista Institucional
**Localização:** Barcelona (atende online e presencial)
**Público:** Brasileiros no Brasil e no exterior
**Conversão primária:** Agendamento de sessão individual (50€/sessão)
**Conversão secundária (futuro):** Curso "Desaprender o Tempo"
**Metodologia:** Why Before What — UX Strategist & Designer
**Status:** Documento de referência para implementação

### Stack Tecnológico

| Camada | Tecnologia | Função |
|---|---|---|
| **Framework** | Next.js 15 (App Router) | SSG, ISR, rotas, SEO, image optimization |
| **UI** | React 19 + Tailwind CSS 4 + Shadcn/ui | Componentes, estilização, design system |
| **Hospedagem** | Vercel (Hobby — gratuito) | Deploy, CDN, domínio custom, HTTPS automático |
| **Domínio** | `rizomatravessia.com` | ~12€/ano (Namecheap/Porkbun) |
| **Blog/Newsletter** | Substack | Motor de conteúdo + e-mail. Posts puxados via RSS |
| **Agendamento** | Calendly | Embed na página de booking |
| **Redes sociais** | Instagram | Distribuição e topo de funil |
| **Analytics** | Vercel Analytics + Google Search Console | Métricas de performance e SEO |
| **E-mail** | Substack (nativo) | Sequências automatizadas e newsletter |
| **Design** | Canva Pro | Assets visuais, PDF do lead magnet |
| **Cursos (futuro)** | Kiwify | Plataforma de venda de curso |

---

## Índice

1. [Reenquadramento do Problema](#1-reenquadramento-do-problema)
2. [Arquitetura da Informação](#2-arquitetura-da-informação)
3. [Especificações UX Página a Página](#3-especificações-ux-página-a-página)
4. [Fluxos de Usuário](#4-fluxos-de-usuário)
5. [Design System (Tailwind + Shadcn)](#5-design-system-tailwind--shadcn)
6. [Integração Técnica](#6-integração-técnica)
7. [Análise de Trade-Offs](#7-análise-de-trade-offs)
8. [Prioridade de Implementação](#8-prioridade-de-implementação)
9. [Brief para Direção Criativa](#9-brief-para-direção-criativa)

---

## 1. Reenquadramento do Problema

### Problema do Usuário

Brasileiros que vivem no exterior (ou em transição) enfrentam uma crise identitária que a terapia convencional não resolve — e muitas vezes reforça. Eles sentem que não pertencem a lugar nenhum, que perderam referências de quem são, e que os terapeutas disponíveis tentam "consertá-los" para se encaixar num sistema que já os machuca. Precisam de alguém que fale sua língua (literal e filosófica), que não patologize sua crise, e que ofereça um método que invente novos modos de existir em vez de adaptar os antigos.

**Em uma frase:** "Preciso de ajuda, mas não do tipo que tenta me encaixar de volta na caixa."

### Objetivo de Negócio

Construir uma presença digital que transforme desconhecidos em clientes de sessões individuais de esquizoanálise (50€/sessão), partindo do zero absoluto — sem audiência, sem lista de e-mail, sem reconhecimento de marca. O funil precisa:

1. **Atrair** tráfego orgânico (SEO + Instagram + Substack) com conteúdo de autoridade
2. **Captar** leads através de um lead magnet relevante
3. **Nutrir** a confiança via sequência de e-mails
4. **Converter** em agendamentos de sessão

### Critérios de Sucesso

| Métrica | Alvo (6 meses) | Como medir |
|---|---|---|
| Assinantes Substack/Newsletter | 500+ | Painel Substack |
| Taxa de conversão do lead magnet | >25% dos visitantes da landing page | Vercel Analytics + UTM |
| Taxa de abertura de e-mails | >45% | Substack analytics |
| Agendamentos mensais | 8-12 sessões/mês | Calendly analytics |
| Posição SEO para keyword primária | Top 20 em 6 meses | Google Search Console |
| Tempo médio na página de serviços | >3 minutos | Vercel Analytics |
| Core Web Vitals | Verde em todas as métricas | PageSpeed Insights |

---

## 2. Arquitetura da Informação

### 2.1 Mapa do Site

```
rizomatravessia.com (Site próprio — Next.js + Vercel)
│
├── / (Home / SEO Landing Page)
│   route: app/page.tsx
│   Keyword primária: "terapeuta online para brasileiros no exterior"
│   Função: Primeira impressão, qualificação, direcionamento
│
├── /sobre (Página Sobre)
│   route: app/sobre/page.tsx
│   Função: Autoridade, conexão humana, método
│
├── /servicos (Página de Serviços / Sales Page)
│   route: app/servicos/page.tsx
│   Função: Conversão — detalhamento da oferta + CTA agendamento
│
├── /blog (Listagem de Artigos — via Substack RSS)
│   route: app/blog/page.tsx
│   Função: Listagem de posts com cards (título, excerpt, data)
│   Data: Fetch RSS → ISR revalidate 3600s (1h)
│   │
│   └── /blog/[slug] (Artigo individual)
│       route: app/blog/[slug]/page.tsx
│       Função: Renderização do post completo com layout da marca
│       Data: Conteúdo HTML do RSS renderizado com estilos custom
│       Alternativa: Link para post original no Substack
│
├── /guia (Página de Captura do Lead Magnet)
│   route: app/guia/page.tsx
│   "3 perguntas que podem mudar como você entende sua crise"
│   Função: Captura de e-mail
│
├── /obrigado (Página de Agradecimento pós-download)
│   route: app/obrigado/page.tsx
│   Função: Confirmação + próximo passo
│
└── /agendar (Página de Agendamento — Calendly embed)
    route: app/agendar/page.tsx
    Função: Conversão final — agendamento de sessão
```

**Arquivos de infraestrutura SEO (gerados automaticamente):**
```
├── /sitemap.xml      → next-sitemap ou generateSitemap() do App Router
├── /robots.txt       → Gerado via metadata API do Next.js
├── /opengraph-image   → OG images dinâmicas por página
└── layout.tsx         → Metadata global, JSON-LD, Google Fonts
```

### 2.2 Estrutura de Navegação

**Navegação principal (persistente):**

```
┌─────────────────────────────────────────────────────────────┐
│  RIZOMA TRAVESSIA     Início  Sobre  Serviços  Blog  │ [Agendar Sessão] │
└─────────────────────────────────────────────────────────────┘
```

**Regras de navegação:**

- **Logo** à esquerda — link para Home (convenção universal, Jakob's Law)
- **Links primários** centralizados — máximo 4 itens visíveis (Hick's Law: reduzir decisões)
- **CTA "Agendar Sessão"** à direita, estilizado como botão primário — sempre visível, Von Restorff Effect (elemento mais distinto na navegação)
- **Mobile:** hambúrguer menu com CTA "Agendar Sessão" como botão fixo no footer (Fitts's Law: alvo grande, sempre acessível)
- **Active state:** Link da página atual recebe underline ou peso diferente — Visibility of system status (Nielsen #1)
- **Componente Shadcn:** `NavigationMenu` para desktop, `Sheet` para mobile drawer

### 2.3 Hierarquia de Conteúdo por Página

| Página | Conteúdo Primário | Conteúdo Secundário | CTA Principal |
|---|---|---|---|
| Home / Landing | Proposta de valor + qualificação | Prova social, preview de método | Lead magnet ou Agendar |
| Sobre | História da Flávia + método | Formação, credenciais | Agendar sessão |
| Serviços | Detalhamento da oferta + preço | FAQ, objeções, depoimentos | Agendar sessão |
| Blog (listagem) | Cards de artigos recentes | Categorias, busca | Ler artigo / Assine |
| Blog (artigo) | Conteúdo completo do post | Artigos relacionados | Lead magnet / Agendar |
| Guia (Lead Magnet) | Benefício do material + formulário | Preview do conteúdo | Baixe grátis |
| Obrigado | Confirmação + próximos passos | Conteúdo extra | Agendar sessão |
| Agendar | Calendly embed + orientações | FAQ rápida | Agendar (via Calendly) |

---

## 3. Especificações UX Página a Página

---

### 3.1 Home / SEO Landing Page

**Problema do usuário que esta página resolve:**
"Estou pesquisando terapeuta online e caí nessa página. Em 5 segundos preciso saber: isso é para mim? Essa pessoa entende o que eu passo? É confiável?"

**Objetivo de negócio:**
Primeira impressão que qualifica o visitante, posiciona a Flávia como única nesse nicho, e direciona para o próximo passo (lead magnet ou agendamento direto).

**Keyword primária:** `terapeuta online para brasileiros no exterior`

#### Wireframe — Desktop

```
┌─────────────────────────────────────────────────────────────────┐
│  RIZOMA TRAVESSIA      Início  Sobre  Serviços  Blog  [Agendar]│
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                         HERO SECTION                            │
│                        max-width: 800px                         │
│                        text-align: center                       │
│                         padding: 96px 24px                      │
│                                                                 │
│         "Você não precisa se encaixar.                          │
│          Precisa inventar outros mundos possíveis."             │
│                      display / 40px / serif                     │
│                                                                 │
│         Esquizoanálise online para brasileiros                  │
│         que estão em crise com o mundo —                        │
│         e consigo mesmos.                                       │
│                    body-lg / 18px / sans-serif                  │
│                                                                 │
│              [  Agendar uma sessão  ]                           │
│              (Baixar guia gratuito)                              │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                    SEÇÃO: PARA QUEM É                           │
│                   max-width: 960px                              │
│                   padding: 64px 24px                            │
│                                                                 │
│    heading-lg: "Você se reconhece?"                             │
│                                                                 │
│  ┌──────────────────┐  ┌──────────────────┐                    │
│  │ "Me sinto        │  │ "Tentei terapia  │                    │
│  │  estranha em     │  │  mas parece que  │                    │
│  │  todos os        │  │  querem me       │                    │
│  │  lugares..."     │  │  consertar..."   │                    │
│  └──────────────────┘  └──────────────────┘                    │
│  ┌──────────────────┐  ┌──────────────────┐                    │
│  │ "Minha vida      │  │ "Preciso de      │                    │
│  │  mudou mas não   │  │  alguém que fale │                    │
│  │  sei quem sou    │  │  minha           │                    │
│  │  nessa vida..."  │  │  língua..."      │                    │
│  └──────────────────┘  └──────────────────┘                    │
│               gap: 24px / grid: 2 colunas                      │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                   SEÇÃO: O QUE É DIFERENTE                      │
│                   max-width: 800px                              │
│                   padding: 64px 24px                            │
│                                                                 │
│    heading-lg: "Isso não é terapia convencional."               │
│                                                                 │
│    body: Breve texto explicando o diferencial da                │
│    esquizoanálise vs. terapia clínica. 3-4 parágrafos          │
│    curtos. Linguagem poética, não técnica.                      │
│                                                                 │
│    (Saiba mais sobre o método →)                                │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                    SEÇÃO: LEAD MAGNET                            │
│                   max-width: 640px                              │
│                   padding: 64px 24px                            │
│                   background: tom-creme-claro                   │
│                                                                 │
│  ┌──────────────────────────────────────────────────────┐      │
│  │  heading-md: "3 perguntas que podem mudar            │      │
│  │   como você entende sua crise"                       │      │
│  │                                                      │      │
│  │  body-sm: Mini-guia gratuito com 3 perguntas         │      │
│  │  esquizoanalíticas para cartografar o que te          │      │
│  │  atravessa.                                          │      │
│  │                                                      │      │
│  │  [ Seu melhor e-mail _________________________ ]     │      │
│  │  [        Quero receber o guia        ]              │      │
│  │                                                      │      │
│  │  caption: Sem spam. Apenas conteúdo que importa.     │      │
│  └──────────────────────────────────────────────────────┘      │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                     SEÇÃO: SOBRE A FLÁVIA                       │
│                    max-width: 960px                              │
│                    padding: 64px 24px                            │
│                                                                 │
│    ┌──────────┐   heading-md: "Flávia"                          │
│    │  [foto]  │   body: Breve bio — 3 linhas. Quem é,           │
│    │          │   de onde vem, por que faz o que faz.            │
│    │          │   Formação resumida em 1 linha.                  │
│    └──────────┘   (Conheça minha história →)                    │
│       200px        texto ao lado da foto                        │
│                    Componente: next/image com blur placeholder  │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                        FOOTER                                   │
│                   padding: 48px 24px                            │
│                   background: tom-terra-escuro                  │
│                                                                 │
│    RIZOMA TRAVESSIA                                             │
│    Flávia — Esquizoanalista | Barcelona                         │
│    Instagram: @rizomatravessia                                  │
│    E-mail: contato@rizomatravessia.com                          │
│                                                                 │
│    © 2026 Rizoma Travessia                                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

#### Racional de Design

- **Hero com frase poética** (não descritiva): Captura emocional imediata. A frase usa a linguagem do público ("se encaixar", "outros mundos") — Match between system and real world (Nielsen #2). O subtítulo descritivo ancora o contexto concreto (esquizoanálise online, brasileiros, crise).
- **Seção "Você se reconhece?"** com frases reais do público: Técnica de espelhamento. Reduz cognitive load ao fazer o visitante pensar "sim, sou eu" em vez de processar uma lista de características. Cards em grid 2x2 para escaneabilidade (Miller's Law: chunking em grupos visuais).
- **CTA duplo no hero**: Botão primário (Agendar) para quem já está pronto + link secundário (Guia gratuito) para quem precisa de mais informação — atende dois estágios de intenção sem sobrecarregar (Hick's Law).
- **Lead magnet com fundo diferenciado**: Von Restorff Effect — a mudança de background cria contraste visual que sinaliza "isso é diferente/especial", aumentando a taxa de conversão do formulário.
- **Formulário com campo único (e-mail)**: Cada campo adicional reduz a conversão em ~11% (dados de indústria). Um campo = máxima conversão. O nome pode ser capturado no primeiro e-mail.
- **Microcopy "Sem spam"**: Reduz ansiedade (Error prevention, Nielsen #5) — previne a objeção antes que ela surja.

#### Comportamento Responsivo (Mobile)

```
@mobile (< 768px):
- Hero: padding reduzido para 48px 16px
- Grid de citações: 1 coluna (stack vertical)
- Seção "Sobre Flávia": foto acima do texto (stack vertical)
- Lead magnet: formulário full-width
- CTA "Agendar Sessão": botão fixo no footer da tela (sticky bottom bar, 56px altura)
- Navegação: Shadcn Sheet como mobile drawer
- Tamanho mínimo de toque: 44x44px em todos os elementos interativos
```

#### Estados a Projetar

```
Estados:
- Default (conteúdo completo — SSG, sem loading visível)
- Formulário: estado vazio, preenchendo, erro (e-mail inválido), sucesso (redirect para /obrigado)
- Mobile: sticky CTA bar visível após scroll de 300px
```

---

### 3.2 Página Sobre

**Problema do usuário que esta página resolve:**
"Quem é essa pessoa? Por que eu deveria confiar nela? Ela entende o que eu passo? Não é mais uma terapeuta genérica?"

**Objetivo de negócio:**
Construir autoridade e conexão emocional. Transformar curiosidade em confiança. A página Sobre é frequentemente a segunda mais visitada — é onde a decisão de "vou investir meu tempo nisso" acontece.

#### Wireframe — Desktop

```
┌─────────────────────────────────────────────────────────────────┐
│  NAV (igual todas as páginas)                                   │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                     HERO PESSOAL                                │
│                    max-width: 800px                              │
│                    padding: 64px 24px                            │
│                                                                 │
│    ┌────────────────┐                                           │
│    │                │   display: "Flávia"                        │
│    │   [foto da     │   heading-lg: "Filósofa. Esquizoanalista. │
│    │    Flávia,     │    Inventora de mundos possíveis."         │
│    │    retrato,    │                                           │
│    │    natural]    │   body: Parágrafo de abertura —            │
│    │                │   quem é, de onde vem, por que está        │
│    │                │   em Barcelona, e o que a move.            │
│    └────────────────┘                                           │
│        280px              texto ao lado, vertical-align: top    │
│                           Imagem: next/image, priority, blur    │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                    SEÇÃO: MINHA TRAVESSIA                        │
│                   max-width: 720px                              │
│                   padding: 64px 24px                            │
│                                                                 │
│    heading-lg: "Minha travessia"                                │
│                                                                 │
│    body: 3-5 parágrafos narrativos. A história da Flávia        │
│    contada como travessia — do Brasil à Espanha, da             │
│    filosofia à esquizoanálise. Não é currículo,                 │
│    é narrativa. O leitor deve se ver espelhado.                 │
│                                                                 │
│    Ponto de virada pessoal: momento em que entendeu             │
│    que o sistema convencional não bastava.                      │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                    SEÇÃO: O MÉTODO                               │
│                   max-width: 720px                              │
│                   padding: 64px 24px                            │
│                                                                 │
│    heading-lg: "O que é esquizoanálise?"                        │
│                                                                 │
│    body: Explicação acessível do método — não acadêmica.        │
│    Foco em: o que o cliente sente de diferente na prática.      │
│    Frases curtas, exemplos concretos.                           │
│                                                                 │
│    ┌───────────────────────────────────────────────────┐        │
│    │  heading-sm: "Terapia convencional"    │   →      │        │
│    │  body: "Pergunta: o que há de errado   │          │        │
│    │   com você?"                           │          │        │
│    ├────────────────────────────────────────┤          │        │
│    │  heading-sm: "Esquizoanálise"          │          │        │
│    │  body: "Pergunta: que outros mundos    │          │        │
│    │   você pode inventar?"                 │          │        │
│    └───────────────────────────────────────────────────┘        │
│        Comparativo visual — não tabela, mas contraste           │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                    SEÇÃO: FORMAÇÃO                               │
│                   max-width: 720px                              │
│                   padding: 48px 24px                            │
│                                                                 │
│    heading-md: "Formação e percurso"                            │
│                                                                 │
│    Lista simples (não ostensiva) das formações,                 │
│    em formato inline ou lista curta.                            │
│    Tom: factual, confiável, sem soberba.                        │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                    SEÇÃO: CTA FINAL                              │
│                   max-width: 640px                              │
│                   padding: 64px 24px                            │
│                   text-align: center                            │
│                   background: tom-creme-claro                   │
│                                                                 │
│    heading-md: "Se algo aqui ressoou, vamos conversar."         │
│                                                                 │
│    body: Uma sessão não é compromisso — é um encontro.          │
│                                                                 │
│    [  Agendar uma sessão  ]                                     │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│  FOOTER                                                         │
└─────────────────────────────────────────────────────────────────┘
```

#### Racional de Design

- **Foto natural, não corporativa**: A foto deve ser retrato autêntico (não stock, não pose de consultório). Gera conexão imediata — Peak-End Rule: a primeira impressão visual define o tom emocional da experiência. Servida via `next/image` com blur placeholder para performance.
- **Narrativa em vez de currículo**: Text walls são anti-pattern, mas storytelling curto é exceção. Parágrafos de 2-3 linhas, espaçamento generoso (24px entre parágrafos), max-width 720px para legibilidade ótima (65-75 caracteres por linha).
- **Comparativo visual do método**: Não é tabela (excessivamente formal). É contraste lado a lado que cristaliza a diferença em uma olhada. Reduz cognitive load — em vez de explicar a esquizoanálise abstratamente, mostra o contraste concreto.
- **Formação como rodapé, não como protagonista**: A autoridade da Flávia vem da narrativa e do método, não de uma lista de diplomas. A formação aparece, mas subordinada à história. Princípio: credencial suporta, não lidera.
- **CTA com linguagem de convite**: "Se algo aqui ressoou" — valida a experiência emocional do leitor. "Vamos conversar" — baixa pressão. "Uma sessão não é compromisso" — reduz objeção. Error prevention aplicado à ansiedade de conversão.

#### Comportamento Responsivo (Mobile)

```
@mobile (< 768px):
- Hero: foto acima do texto, full-width (não recortada lateralmente)
- Texto narrativo: max-width: 100%, padding: 32px 16px
- Comparativo: stack vertical (convencional em cima, esquizoanálise embaixo)
- CTA sticky bottom bar permanece
```

#### Estados a Projetar

```
Estados:
- Default (conteúdo completo — SSG)
- Imagem da foto: blur placeholder via next/image (LQIP automático)
```

---

### 3.3 Página de Serviços / Sales Page

**Problema do usuário que esta página resolve:**
"Ok, me interessei. Mas como funciona na prática? Quanto custa? É para mim mesmo? Quais são as objeções que eu preciso resolver antes de dar esse passo?"

**Objetivo de negócio:**
Conversão direta em agendamento de sessão. Esta é a página mais importante do funil — tudo leva aqui. Precisa resolver objeções, apresentar o valor, e facilitar o passo final.

#### Wireframe — Desktop (Long-Form Sales Page)

```
┌─────────────────────────────────────────────────────────────────┐
│  NAV                                                            │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                        HERO DA OFERTA                           │
│                       max-width: 800px                          │
│                       padding: 64px 24px                        │
│                       text-align: center                        │
│                                                                 │
│    display: "Sessão Individual de Esquizoanálise"               │
│                                                                 │
│    heading-lg: "Um espaço para inventar outros                  │
│     modos de existir — com alguém que fala                      │
│     a sua língua."                                              │
│                                                                 │
│    body: Online (Brasil e exterior) ou presencial               │
│    (Barcelona). Em português.                                   │
│                                                                 │
│    [  Agendar minha sessão — 50€  ]                             │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                   SEÇÃO: PARA QUEM É                             │
│                  max-width: 720px                                │
│                  padding: 48px 24px                              │
│                                                                 │
│    heading-lg: "Para quem é este trabalho"                      │
│                                                                 │
│    Lista com ícones (check ou seta) — não bullets genéricos:    │
│                                                                 │
│    → Você sente que não pertence — nem ao lugar de onde         │
│      veio, nem onde está agora                                  │
│    → A terapia convencional parece querer te "consertar"        │
│    → Você quer entender seus padrões sem ficar presa            │
│      no mesmo looping                                           │
│    → Precisa de alguém que entenda o que é ser brasileira       │
│      longe do Brasil                                            │
│    → Quer inventar modos de vida mais potentes                  │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                   SEÇÃO: COMO FUNCIONA                           │
│                  max-width: 720px                                │
│                  padding: 48px 24px                              │
│                                                                 │
│    heading-lg: "Como funciona"                                  │
│                                                                 │
│    ① Você agenda um horário                                     │
│       body-sm: Escolha o dia e horário que funciona             │
│       para você via Calendly.                                   │
│                                                                 │
│    ② Nos encontramos online (ou presencial)                     │
│       body-sm: Sessões de ~50 minutos via Google Meet.          │
│       Presencial em Barcelona mediante disponibilidade.         │
│                                                                 │
│    ③ Começamos a cartografar juntas                             │
│       body-sm: Não há modelo pronto. O trabalho se              │
│       inventa no encontro.                                      │
│                                                                 │
│    (Sequência visual de 3 passos — numeração grande)            │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                   SEÇÃO: O QUE ESPERAR                           │
│                  max-width: 720px                                │
│                  padding: 48px 24px                              │
│                                                                 │
│    heading-lg: "O que esperar (e o que não esperar)"            │
│                                                                 │
│    Duas colunas:                                                │
│                                                                 │
│    ┌────────────────────┐  ┌────────────────────────┐          │
│    │ heading-sm:        │  │ heading-sm:            │          │
│    │ "Espere"           │  │ "Não espere"           │          │
│    │                    │  │                        │          │
│    │ • Escuta profunda  │  │ • Diagnósticos         │          │
│    │ • Perguntas que    │  │ • Receitas prontas     │          │
│    │   deslocam         │  │ • "Consertos"          │          │
│    │ • Espaço para      │  │ • Adaptação forçada    │          │
│    │   inventar         │  │ • Looping no sintoma   │          │
│    │ • Português do     │  │                        │          │
│    │   Brasil           │  │                        │          │
│    └────────────────────┘  └────────────────────────┘          │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                   SEÇÃO: INVESTIMENTO                            │
│                  max-width: 640px                                │
│                  padding: 64px 24px                              │
│                  text-align: center                              │
│                  background: tom-creme-claro                     │
│                                                                 │
│  ┌──────────────────────────────────────────────────────┐      │
│  │                                                      │      │
│  │  heading-lg: "Investimento"                          │      │
│  │                                                      │      │
│  │  display (grande): "50€"                             │      │
│  │  body: por sessão                                    │      │
│  │                                                      │      │
│  │  body-sm: Pagamento via transferência bancária       │      │
│  │  ou PIX. Sessões avulsas — sem pacotes               │      │
│  │  obrigatórios.                                       │      │
│  │                                                      │      │
│  │  [  Agendar minha sessão  ]                          │      │
│  │                                                      │      │
│  └──────────────────────────────────────────────────────┘      │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                   SEÇÃO: FAQ                                     │
│                  max-width: 720px                                │
│                  padding: 48px 24px                              │
│                                                                 │
│    heading-lg: "Perguntas frequentes"                           │
│                                                                 │
│    Componente: Shadcn Accordion (type="single", collapsible)    │
│                                                                 │
│    ┌──────────────────────────────────────────────────┐        │
│    │ ▸ Preciso ter experiência com terapia?           │        │
│    │──────────────────────────────────────────────────│        │
│    │ ▸ Qual a diferença entre esquizoanálise          │        │
│    │   e psicanálise?                                 │        │
│    │──────────────────────────────────────────────────│        │
│    │ ▸ Posso agendar de qualquer país?                │        │
│    │──────────────────────────────────────────────────│        │
│    │ ▸ E se eu não souber o que falar?                │        │
│    │──────────────────────────────────────────────────│        │
│    │ ▸ Como funciona o pagamento?                     │        │
│    └──────────────────────────────────────────────────┘        │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                   SEÇÃO: CTA FINAL                               │
│                  max-width: 640px                                │
│                  padding: 64px 24px                              │
│                  text-align: center                              │
│                                                                 │
│    heading-md: "Pronta para começar?"                           │
│                                                                 │
│    body: "Se você chegou até aqui, talvez esse                  │
│    encontro já esteja acontecendo."                             │
│                                                                 │
│    [  Agendar minha sessão  ]                                   │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│  FOOTER                                                         │
└─────────────────────────────────────────────────────────────────┘
```

#### Racional de Design

- **Long-form com múltiplos CTAs**: O CTA "Agendar" aparece 3 vezes (hero, seção investimento, CTA final). Cada posição atende um estágio diferente de convicção. O visitante convicto converte no hero; o hesitante converte após o FAQ. Fitts's Law: o alvo está sempre próximo quando a decisão acontece.
- **Seção "Para quem é" com linguagem do público**: Frases extraídas diretamente da pesquisa de público (seção 3 do funnel). Match between system and real world (Nielsen #2) — o visitante lê suas próprias palavras.
- **"Como funciona" em 3 passos numerados**: Zeigarnik Effect aplicado inversamente — mostrar que o processo é simples (3 passos) reduz ansiedade. Numeração grande cria hierarquia visual (Aesthetic and minimalist design, Nielsen #8).
- **"O que esperar / não esperar"**: Técnica de objeção-handling. Resolve a objeção mais comum ("não quero terapia convencional") antes que ela vire objeção de compra. Duas colunas criam contraste visual imediato.
- **FAQ em Shadcn Accordion**: Progressive disclosure — apresenta as perguntas (reconhecimento) sem forçar a leitura de todas as respostas (reduz extraneous cognitive load). Accordion é o padrão esperado para FAQs (Jakob's Law). Shadcn Accordion já vem com animação, acessibilidade (aria-expanded) e keyboard navigation.
- **Preço isolado em bloco visual**: Von Restorff Effect — o preço tem destaque tipográfico (display, tamanho grande) e fundo diferenciado. Transparência gera confiança.
- **"Sessões avulsas — sem pacotes obrigatórios"**: Reduz commitment anxiety. Error prevention.

#### Comportamento Responsivo (Mobile)

```
@mobile (< 768px):
- Hero: padding 48px 16px, botão full-width
- "Para quem é": lista vertical, ícones à esquerda
- "Como funciona": steps empilhados verticalmente, números grandes à esquerda
- "Espere / Não espere": stack vertical (Espere primeiro)
- Preço: mantém destaque central, botão full-width
- FAQ: accordions full-width, área de toque 44px+ por item
- CTA sticky bottom bar
```

#### Estados a Projetar

```
Estados:
- Default (conteúdo completo — SSG)
- FAQ: accordion fechado (default), accordion aberto (um por vez)
- CTA: hover state, active state, focus state (acessibilidade)
```

---

### 3.4 Blog — Listagem de Artigos

**Problema do usuário que esta página resolve:**
"Quero ver o que essa pessoa escreve. Tem conteúdo que me ajude a entender o método? Posso confiar na qualidade?"

**Objetivo de negócio:**
Mostrar autoridade. Manter visitantes no ecossistema. Cada artigo é uma porta de entrada via SEO.

#### Wireframe — Desktop

```
┌─────────────────────────────────────────────────────────────────┐
│  NAV                                                            │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                    HEADER DO BLOG                                │
│                   max-width: 960px                               │
│                   padding: 64px 24px 32px                       │
│                                                                 │
│    display: "Blog"                                              │
│    body: Reflexões, cartografias e perguntas que                │
│    deslocam. Conteúdo da Flávia via Substack.                   │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                   GRID DE ARTIGOS                                │
│                   max-width: 960px                               │
│                   padding: 0 24px 48px                          │
│                                                                 │
│    ┌───────────────┐  ┌───────────────┐  ┌───────────────┐     │
│    │  caption: DATA │  │  caption: DATA │  │  caption: DATA │   │
│    │  heading-sm:   │  │  heading-sm:   │  │  heading-sm:   │   │
│    │  Título        │  │  Título        │  │  Título        │   │
│    │  body-sm:      │  │  body-sm:      │  │  body-sm:      │   │
│    │  Excerpt...    │  │  Excerpt...    │  │  Excerpt...    │   │
│    │                │  │                │  │                │   │
│    │  (Ler →)       │  │  (Ler →)       │  │  (Ler →)       │   │
│    └───────────────┘  └───────────────┘  └───────────────┘     │
│               gap: 24px / grid: 3 colunas                      │
│                                                                 │
│    (mais artigos carregados via ISR — sem paginação manual)    │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                   SEÇÃO: NEWSLETTER CTA                          │
│                   max-width: 640px                               │
│                   padding: 48px 24px                             │
│                   background: tom-creme-claro                   │
│                                                                 │
│    heading-md: "Receba conteúdos como esses"                   │
│    body-sm: Assine a newsletter da Flávia no Substack.         │
│    [  Assinar newsletter  ] → link para Substack               │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│  FOOTER                                                         │
└─────────────────────────────────────────────────────────────────┘
```

#### Racional de Design

- **Grid de 3 colunas**: Densidade adequada para uma listagem sem sobrecarregar. Cards mínimos: data + título + excerpt + link. Miller's Law: chunking visual.
- **Dados via Substack RSS**: Posts são escritos no Substack e puxados automaticamente. O visitante vê conteúdo fresco sem intervenção manual.
- **CTA para newsletter no final**: Quem explorou o blog está engajado. O CTA leva ao Substack para inscrição direta — mantém o Substack como motor de newsletter.

#### Comportamento Responsivo (Mobile)

```
@mobile (< 768px):
- Grid: 1 coluna, stack vertical
- Cards: full-width
```

---

### 3.5 Blog — Artigo Individual

**Problema do usuário que esta página resolve:**
"Pesquisei algo no Google e cheguei aqui. Quero entender o que é esquizoanálise de forma acessível. Se for bom, talvez eu explore mais."

**Objetivo de negócio:**
Atrair tráfego orgânico para o topo do funil. Construir autoridade. Converter leitor em lead (lead magnet) ou em agendamento direto.

**Keyword primária do artigo âncora:** `o que é esquizoanálise`

#### Wireframe — Desktop

```
┌─────────────────────────────────────────────────────────────────┐
│  NAV                                                            │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                     HEADER DO ARTIGO                             │
│                    max-width: 720px                              │
│                    padding: 48px 24px                            │
│                    margin: 0 auto                                │
│                                                                 │
│    caption: BLOG / data de publicação                           │
│                                                                 │
│    display: "O que é esquizoanálise:                            │
│     um olhar para além do divã"                                 │
│                                                                 │
│    body: Lede / abertura — 2-3 linhas que contextualizam        │
│    e fazem o leitor querer continuar.                           │
│                                                                 │
│    caption: Por Flávia · X minutos de leitura                   │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                     CORPO DO ARTIGO                              │
│                    max-width: 720px                              │
│                    padding: 0 24px                               │
│                                                                 │
│    (Conteúdo HTML do Substack, renderizado com estilos          │
│     custom via Tailwind prose plugin — @tailwindcss/typography) │
│                                                                 │
│    Estrutura de headings para SEO e escaneabilidade:            │
│    H2 > H3 > parágrafos curtos (2-3 linhas)                    │
│                                                                 │
│    Inserções visuais:                                           │
│    - Blockquotes para frases-chave                              │
│    - Listas para conceitos enumeráveis                          │
│    - Separadores sutis entre seções maiores                     │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                     INLINE CTA (meio do artigo)                 │
│                    max-width: 560px                              │
│                    padding: 32px                                 │
│                    background: tom-creme-claro                   │
│                    border-radius: 8px                            │
│                                                                 │
│    heading-sm: "Quer ir mais fundo?"                            │
│    body-sm: Baixe o guia gratuito com 3 perguntas              │
│    esquizoanalíticas para cartografar sua crise.                │
│    [ Seu e-mail _______________ ] [Baixar grátis]              │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                     CTA PÓS-ARTIGO                              │
│                    max-width: 720px                              │
│                    padding: 48px 24px                            │
│                    text-align: center                            │
│                                                                 │
│    heading-md: "Se este texto ressoou..."                       │
│                                                                 │
│    body: Conheça o trabalho da Flávia ou agende                 │
│    uma conversa.                                                │
│                                                                 │
│    [Agendar sessão]  (Conhecer mais →)                          │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                     ARTIGOS RELACIONADOS                         │
│                    max-width: 960px                              │
│                    padding: 48px 24px                            │
│                                                                 │
│    heading-md: "Continue lendo"                                 │
│                                                                 │
│    ┌───────────────┐  ┌───────────────┐  ┌───────────────┐     │
│    │  Título       │  │  Título       │  │  Título       │     │
│    │  body-sm      │  │  body-sm      │  │  body-sm      │     │
│    │  (Ler →)      │  │  (Ler →)      │  │  (Ler →)      │     │
│    └───────────────┘  └───────────────┘  └───────────────┘     │
│               gap: 24px / grid: 3 colunas                      │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│  FOOTER                                                         │
└─────────────────────────────────────────────────────────────────┘
```

#### Racional de Design

- **Max-width 720px para o corpo**: Mantém linhas entre 65-75 caracteres — a faixa ótima de legibilidade. Tailwind `prose` plugin estiliza o HTML do Substack automaticamente.
- **Inline CTA no meio do artigo**: Captura o leitor no momento de máximo engajamento (está lendo, está interessado). Posicionamento após ~40% do artigo maximiza conversão sem interromper quem acabou de começar.
- **Headings hierárquicos (H2, H3)**: Essencial para SEO + escaneabilidade. Usuários fazem scan antes de ler (F-pattern). Recognition rather than recall (Nielsen #6).
- **Artigos relacionados em grid**: Mantém o visitante no ecossistema. 3 itens máximo (Hick's Law). Dados puxados do mesmo feed RSS.
- **Conteúdo renderizado do RSS**: O HTML vem do Substack. O `@tailwindcss/typography` (`prose`) estiliza headings, parágrafos, listas, blockquotes, etc. com os tokens da marca.

#### Comportamento Responsivo (Mobile)

```
@mobile (< 768px):
- Corpo do artigo: padding 0 16px
- Inline CTA: stack vertical (e-mail acima do botão, full-width)
- Artigos relacionados: 1 coluna, stack vertical
- Tipografia: body pode aumentar para 16px (já é o default)
```

#### Estados a Projetar

```
Estados:
- Default (artigo completo — ISR com fallback)
- Loading/Fallback (skeleton com linhas de texto placeholder — para generateStaticParams fallback)
- Inline CTA formulário: vazio, preenchendo, erro, sucesso
- Artigos relacionados: se <3 artigos existem, mostrar o que há
```

---

### 3.6 Página de Captura — Lead Magnet

**Problema do usuário que esta página resolve:**
"Vi algo sobre um guia gratuito e quero baixar, mas não quero dar meu e-mail para receber spam."

**Objetivo de negócio:**
Capturar e-mail para nutrir via sequência de e-mails. Taxa de conversão alvo: >25%.

#### Wireframe — Desktop

```
┌─────────────────────────────────────────────────────────────────┐
│  NAV (simplificada — logo + link para home)                     │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                    CONTEÚDO CENTRAL                              │
│                   max-width: 560px                               │
│                   margin: 0 auto                                 │
│                   padding: 96px 24px                             │
│                   text-align: center                             │
│                                                                 │
│    heading-sm (tag): GUIA GRATUITO                              │
│                                                                 │
│    display: "3 perguntas que podem mudar                        │
│     como você entende sua crise"                                │
│                                                                 │
│    body: Um mini-guia esquizoanalítico com                      │
│    3 perguntas para cartografar o que te                        │
│    atravessa — e começar a ver sua crise                        │
│    como passagem, não como problema.                            │
│                                                                 │
│    ──────────────────────────────                               │
│                                                                 │
│    heading-sm: "O que você vai encontrar:"                      │
│                                                                 │
│    text-align: left                                             │
│    → Pergunta 1: Para mapear de onde vem                        │
│      o que te atravessa                                         │
│    → Pergunta 2: Para identificar o que ainda                   │
│      pulsa em você                                              │
│    → Pergunta 3: Para começar a inventar                        │
│      outros possíveis                                           │
│                                                                 │
│    ──────────────────────────────                               │
│                                                                 │
│  ┌──────────────────────────────────────────┐                  │
│  │  [ Seu melhor e-mail _________________ ] │                  │
│  │  [    Quero receber o guia gr��tis     ]  │                  │
│  │                                          │                  │
│  │  caption: Ao se cadastrar, você recebe   │                  │
│  │  o guia + conteúdos da Flávia via e-mail.│                  │
│  │  Sem spam. Cancele quando quiser.        │                  │
│  └──────────────────────────────────────────┘                  │
│                                                                 │
│  Componentes: Shadcn Input + Button                            │
│  Submit: POST para Substack subscribe endpoint                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

#### Racional de Design

- **Navegação reduzida**: Apenas logo + home. Elimina "saídas" que competem com a conversão (Nielsen #8). Cada link na nav é uma razão para não converter.
- **Layout centralizado, estreito (560px)**: Foco total. Cognitive load mínimo.
- **Preview do conteúdo (3 pontos)**: Reduz incerteza. Recognition rather than recall (Nielsen #6) — ela vê o valor antes de agir.
- **Formulário mínimo**: Um campo (e-mail). O nome pode ser capturado na sequência de boas-vindas.
- **Microcopy de confiança**: "Sem spam. Cancele quando quiser." — previne objeção. Texto em `caption` para não competir com o CTA.

#### Comportamento Responsivo (Mobile)

```
@mobile (< 768px):
- Padding reduzido: 48px 16px
- Formulário: input e botão full-width, stacked
- Tudo já é single-column
```

#### Estados a Projetar

```
Estados:
- Default (formulário vazio — SSG)
- Preenchendo (campo com valor)
- Erro (e-mail inválido — mensagem inline: "Por favor, insira um e-mail válido")
- Sucesso (redirect para /obrigado)
- Loading (botão com spinner/texto "Enviando...")
```

---

### 3.7 Página de Agradecimento (Obrigado)

**Problema do usuário que esta página resolve:**
"Acabei de me cadastrar. Funcionou? Onde está meu guia? O que eu faço agora?"

**Objetivo de negócio:**
Confirmar a entrega, estabelecer expectativa, e direcionar para o próximo passo.

#### Wireframe — Desktop

```
┌─────────────────────────────────────────────────────────────────┐
│  NAV (completa — o usuário agora está no ecossistema)           │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                    CONTEÚDO CENTRAL                              │
│                   max-width: 640px                               │
│                   margin: 0 auto                                 │
│                   padding: 96px 24px                             │
│                   text-align: center                             │
│                                                                 │
│    heading-lg: "Pronto. O guia está a caminho."                 │
│                                                                 │
│    body: Enviamos o mini-guia para o seu e-mail.                │
│    Se não aparecer em alguns minutos, verifique                 │
│    a pasta de spam ou promoções.                                │
│                                                                 │
│    ──────────────────────────────                               │
│                                                                 │
│    heading-md: "Enquanto isso..."                               │
│                                                                 │
│    body: Que tal conhecer o trabalho da Flávia?                 │
│                                                                 │
│    [  Conhecer a Flávia  ]                                      │
│    (Ou agendar uma sessão →)                                    │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│  FOOTER                                                         │
└─────────────────────────────────────────────────────────────────┘
```

#### Racional de Design

- **Confirmação imediata**: Visibility of system status (Nielsen #1). Remove ambiguidade. Instrução sobre spam é proativa (Error prevention).
- **Navegação restaurada**: Após conversão, o usuário volta ao ecossistema.
- **Redirecionamento suave**: CTA "Conhecer a Flávia" → Sobre. Link "Agendar" para os decididos. Peak-End Rule: experiência termina com convite amigável.

---

### 3.8 Página de Agendamento (Agendar)

**Problema do usuário que esta página resolve:**
"Decidi agendar. Quero fazer isso de forma rápida e sem complicação."

**Objetivo de negócio:**
Conversão final — transformar intenção em sessão agendada.

#### Wireframe — Desktop

```
┌─────────────────────────────────────────────────────────────────┐
│  NAV                                                            │
│─────────────────────────────────────────────────────────────────│
│                                                                 │
│                    CONTEÚDO CENTRAL                              │
│                   max-width: 960px                               │
│                   padding: 48px 24px                             │
│                                                                 │
│    heading-lg: "Agendar uma sessão"                             │
│                                                                 │
│    ┌──────────────────────┬───────────────────────────────┐    │
│    │                      │                               │    │
│    │   INFORMAÇÕES        │   CALENDLY EMBED              │    │
│    │   RÁPIDAS            │                               │    │
│    │                      │   (Widget de agendamento      │    │
│    │   heading-sm:        │    integrado, responsivo)     │    │
│    │   "Como funciona"    │                               │    │
│    │                      │   Componente: CalendlyEmbed   │    │
│    │   body-sm:           │   (react-calendly ou iframe)  │    │
│    │   • Sessão de ~50min │   min-height: 600px           │    │
│    │   • Online via Meet  │                               │    │
│    │   • Investimento:    │                               │    │
│    │     50€/sessão       │                               │    │
│    │   • Pagamento após   │                               │    │
│    │     agendamento      │                               │    │
│    │                      │                               │    │
│    │   ──────────────     │                               │    │
│    │                      │                               │    │
│    │   heading-sm:        │                               │    │
│    │   "Dúvidas?"         │                               │    │
│    │                      │                               │    │
│    │   body-sm:           │                               │    │
│    │   Escreva para       │                               │    │
│    │   contato@...        │                               │    │
│    │                      │                               │    │
│    └──────────────────────┴───────────────────────────────┘    │
│       280px                        fluid                       │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│  FOOTER                                                         │
└─────────────────────────────────────────────────────────────────┘
```

#### Racional de Design

- **Layout em 2 colunas**: Info resolve dúvidas de último segundo. Recognition rather than recall (Nielsen #6).
- **Calendly embed (não redirect)**: Manter no site reduz drop-off. Usando `react-calendly` ou iframe com wrapper estilizado.
- **Informações mínimas**: Apenas o essencial para o momento da decisão (Nielsen #8).
- **Contato alternativo**: User control and freedom (Nielsen #3) — saída antes do abandono.

#### Comportamento Responsivo (Mobile)

```
@mobile (< 768px):
- Stack vertical: informações acima, Calendly abaixo
- Calendly embed: full-width, min-height: 700px
```

#### Estados a Projetar

```
Estados:
- Default (Calendly carregando)
- Calendly loading (skeleton ou spinner)
- Calendly carregado (widget funcional)
- Calendly erro (fallback: "Se o calendário não carregar, acesse diretamente: [link]")
```

---

## 4. Fluxos de Usuário

### 4.1 Fluxo Primário: Visitante Frio → Lead Magnet → Nurture → Sessão

```
┌──────────────────────────────────────────────────────────────────────────┐
│                                                                          │
│   FONTE DE TRÁFEGO              PÁGINA              AÇÃO                │
│                                                                          │
│   Google (SEO)  ──────→  Blog /blog/[slug]    ──→  Lê o artigo          │
│   Instagram bio ──────→  Home /               ──→  Escaneia a página    │
│   Indicação     ──────→  Home /               ──→  Escaneia a página    │
│                                                                          │
│                              │                                           │
│                              ▼                                           │
│                                                                          │
│                    ┌─ Engajou com o conteúdo? ─┐                         │
│                    │                            │                         │
│                   SIM                          NÃO                       │
│                    │                            │                         │
│                    ▼                            ▼                         │
│                                                                          │
│            Vê CTA do Lead Magnet          Bounce (inevitável)            │
│            (inline ou na home)            Mitigação: retargeting         │
│                    │                      Instagram (orgânico)           │
│                    ▼                                                     │
│                                                                          │
│            Página Lead Magnet                                            │
│            (/guia)                                                       │
│                    │                                                     │
│            ┌─ Converte? ─┐                                               │
│            │              │                                               │
│           SIM            NÃO                                             │
│            │              │                                               │
│            ▼              ▼                                               │
│                                                                          │
│     Thank You Page    Volta ao site                                      │
│     (/obrigado)       (pode converter depois                             │
│            │           via CTA na home ou blog)                          │
│            ▼                                                             │
│                                                                          │
│     Recebe e-mail com PDF                                                │
│     (automação Substack)                                                 │
│            │                                                             │
│            ▼                                                             │
│                                                                          │
│     Sequência de 7 e-mails                                               │
│     (boas-vindas → valor → história → convite)                           │
│            │                                                             │
│            │  E-mail 4-5: CTA "Agendar sessão"                          │
│            │  E-mail 7: CTA final + escassez suave                      │
│            ▼                                                             │
│                                                                          │
│     ┌─ Clica no CTA de agendamento? ─┐                                  │
│     │                                  │                                  │
│    SIM                                NÃO                                │
│     │                                  │                                  │
│     ▼                                  ▼                                  │
│                                                                          │
│  Página de Serviços            Permanece na lista.                       │
│  (/servicos)                   Recebe newsletter semanal                 │
│     │                          do Substack (via blog).                   │
│     │  Lê a sales page         Pode converter no futuro.                 │
│     ▼                                                                    │
│                                                                          │
│  ┌─ Convencido? ─┐                                                      │
│  │                │                                                      │
│ SIM              NÃO                                                    │
│  │                │                                                      │
│  ▼                ▼                                                      │
│                                                                          │
│ Página Booking   Volta para o blog,                                      │
│ (/agendar)       lê mais, decide depois.                                 │
│  │                                                                       │
│  ▼                                                                       │
│                                                                          │
│ Agenda via Calendly                                                      │
│ → Confirmação automática por e-mail                                      │
│ → Sessão realizada                                                       │
│ → Follow-up para re-agendamento                                         │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
```

### 4.2 Fluxo Secundário: Blog → Sobre → Sessão

```
Google (SEO) → /blog/[slug] → Lê artigo → CTA "Sobre" →
→ /sobre → Lê história → Confia → CTA "Agendar" →
→ /servicos → Resolve objeções → CTA "Agendar" →
→ /agendar → Calendly → Sessão agendada
```

**Pontos de drop-off e mitigação:**

| Ponto de Drop-Off | Estratégia de Prevenção |
|---|---|
| Artigo muito longo, perde interesse | Headings escaneáveis, inline CTA no meio do artigo |
| Página Sobre não gera confiança | Foto autêntica, narrativa pessoal, linguagem espelhada |
| Preço na Sales Page causa hesitação | Sessões avulsas (sem pacote), FAQ sobre pagamento |
| Calendly não carrega ou confunde | Fallback link direto, informações ao lado do widget |
| E-mail cai no spam | Instrução explícita na /obrigado |

### 4.3 Fluxo Instagram → Landing → Booking

```
Instagram (post/story/bio link) → / (Home)
→ Se já aquecido pelo conteúdo: CTA "Agendar" direto → /agendar
→ Se curioso: Lead Magnet → /guia → Sequência de e-mails → /agendar
```

**Link na bio do Instagram:** Link direto para a Home ou mini link-tree com 3 opções:
1. "Agendar sessão" → /agendar
2. "Guia gratuito" → /guia
3. "Sobre mim" → /sobre

---

## 5. Design System (Tailwind + Shadcn)

### 5.1 Configuração Tailwind — Tokens de Cor

Paleta orgânica: terra, musgo, ocre, creme. Comunicam calor, acolhimento, natureza, movimento.

```ts
// tailwind.config.ts (ou CSS variables em globals.css)
const config = {
  theme: {
    extend: {
      colors: {
        // Primárias
        terra:        { DEFAULT: '#6B4C3B', light: '#8B6C5B' },
        musgo:        { DEFAULT: '#5A6B4A', light: '#7A8B6A', dark: '#4A5B3A' },
        ocre:         { DEFAULT: '#C49A4B', light: '#D4AA5B' },
        creme:        { DEFAULT: '#F5F0E8', light: '#FAF7F2' },
        areia:        '#E8DFD0',

        // Neutras (via CSS variables para Shadcn)
        background:   'hsl(var(--background))',        // #F5F0E8 (creme)
        foreground:   'hsl(var(--foreground))',         // #2D2A26 (texto)
        muted:        { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        card:         { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        primary:      { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary:    { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        accent:       { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        destructive:  { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        ring:         'hsl(var(--ring))',
        border:       'hsl(var(--border))',
        input:        'hsl(var(--input))',
      },
    },
  },
}
```

```css
/* globals.css — CSS Variables para Shadcn */
@layer base {
  :root {
    --background:       38 30% 93%;      /* #F5F0E8 creme */
    --foreground:       30 6% 16%;       /* #2D2A26 texto principal */

    --card:             38 40% 96%;      /* #FAF7F2 creme claro */
    --card-foreground:  30 6% 16%;       /* #2D2A26 */

    --primary:          95 19% 35%;      /* #5A6B4A musgo */
    --primary-foreground: 0 0% 100%;     /* branco */

    --secondary:        26 29% 33%;      /* #6B4C3B terra */
    --secondary-foreground: 0 0% 100%;   /* branco */

    --accent:           38 55% 53%;      /* #C49A4B ocre */
    --accent-foreground: 30 6% 16%;      /* texto */

    --muted:            33 22% 86%;      /* #E8DFD0 areia */
    --muted-foreground: 30 8% 41%;       /* #5C564E texto leve */

    --destructive:      5 44% 44%;       /* #A0453E erro */
    --destructive-foreground: 0 0% 100%;

    --border:           33 22% 86%;      /* areia */
    --input:            33 22% 86%;      /* areia */
    --ring:             26 29% 33%;      /* terra (focus) */

    --radius: 0.25rem;                   /* 4px base */
  }
}
```

**Verificação de contraste (WCAG 2.1 AA):**

| Combinação | Ratio | Status |
|---|---|---|
| foreground sobre background (#2D2A26 / #F5F0E8) | ~11:1 | Aprovado (AA e AAA) |
| muted-foreground sobre background (#5C564E / #F5F0E8) | ~6.5:1 | Aprovado (AA) |
| primary-foreground sobre primary (#FFF / #5A6B4A) | ~5.2:1 | Aprovado (AA) |
| secondary-foreground sobre secondary (#FFF / #6B4C3B) | ~5.8:1 | Aprovado (AA) |
| destructive sobre background (#A0453E / #F5F0E8) | ~5.5:1 | Aprovado (AA) |

### 5.2 Tipografia

**Google Fonts (custo zero, variable fonts):**
- **Serif (headings):** Playfair Display — elegante, orgânica, com personalidade
- **Sans-serif (body/interface):** Source Sans 3 — humanista, legível, sem frieza

```ts
// app/layout.tsx
import { Playfair_Display, Source_Sans_3 } from 'next/font/google'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})
```

```ts
// tailwind.config.ts
fontFamily: {
  serif: ['var(--font-serif)', 'Georgia', 'serif'],
  sans:  ['var(--font-sans)', 'system-ui', 'sans-serif'],
},
fontSize: {
  'display':    ['2.5rem',  { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],    // 40px
  'display-sm': ['2rem',    { lineHeight: '1.25', letterSpacing: '-0.02em', fontWeight: '700' }],   // 32px
  'heading-lg': ['1.75rem', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],    // 28px
  'heading-md': ['1.375rem',{ lineHeight: '1.35', fontWeight: '600' }],                              // 22px
  'heading-sm': ['1.125rem',{ lineHeight: '1.4', fontWeight: '600' }],                               // 18px
  'body-lg':    ['1.125rem',{ lineHeight: '1.6', fontWeight: '400' }],                               // 18px
  'body':       ['1rem',    { lineHeight: '1.6', fontWeight: '400' }],                               // 16px
  'body-sm':    ['0.875rem',{ lineHeight: '1.5', fontWeight: '400' }],                               // 14px
  'caption':    ['0.75rem', { lineHeight: '1.4', fontWeight: '400' }],                               // 12px
},
```

**Nota:** Headings usam `font-serif`. Body/interface usam `font-sans`. Tamanhos maiores que o baseline B2B SaaS porque o contexto é editorial/pessoal.

### 5.3 Espaçamento e Layout

```ts
// tailwind.config.ts
spacing: {
  // escala padrão do Tailwind já cobre 8px grid
  // custom tokens para naming semântico:
},
maxWidth: {
  'content':  '720px',   // texto de leitura
  'wide':     '960px',   // grids, cards
  'narrow':   '560px',   // formulários, landing
},
borderRadius: {
  sm:   '4px',    // inputs, botões
  md:   '8px',    // cards, painéis
  lg:   '12px',   // cards grandes, imagens
  xl:   '24px',   // elementos decorativos
  full: '999px',  // avatares, badges
},
```

### 5.4 Inventário de Componentes Shadcn

| Componente Shadcn | Uso no projeto |
|---|---|
| `Button` | CTAs (primário: musgo, secundário: ghost/terra, link) |
| `Input` | Campo de e-mail do lead magnet |
| `Accordion` | FAQ na página de serviços |
| `NavigationMenu` | Nav desktop |
| `Sheet` | Mobile drawer menu |
| `Card` | Cards de artigo, cards de citação |
| `Separator` | Divisores entre seções |
| `Badge` | Tags como "GUIA GRATUITO" |

**Botão primário (exemplo de override):**
```tsx
<Button className="bg-musgo hover:bg-musgo-dark text-white px-7 py-3.5 text-base font-semibold min-h-[48px]">
  Agendar uma sessão
</Button>
```

**Botão secundário (ghost):**
```tsx
<Button variant="outline" className="border-terra text-terra hover:bg-areia px-7 py-3.5">
  Conheça mais
</Button>
```

### 5.5 Prose (Blog Content Styling)

```ts
// tailwind.config.ts — @tailwindcss/typography customizado
typography: {
  DEFAULT: {
    css: {
      '--tw-prose-body':       '#2D2A26',
      '--tw-prose-headings':   '#1A1816',
      '--tw-prose-links':      '#6B4C3B',
      '--tw-prose-bold':       '#2D2A26',
      '--tw-prose-quotes':     '#5C564E',
      '--tw-prose-quote-borders': '#C49A4B',  // ocre
      maxWidth: '720px',
      lineHeight: '1.7',
      fontSize: '1rem',
      h2: { fontFamily: 'var(--font-serif)', fontWeight: '600' },
      h3: { fontFamily: 'var(--font-serif)', fontWeight: '600' },
      a:  { textDecoration: 'underline', '&:hover': { color: '#5A6B4A' } },
    },
  },
},
```

### 5.6 Acessibilidade (WCAG 2.1 AA)

| Requisito | Implementação |
|---|---|
| **Contraste** | Mínimo 4.5:1 para body, 3:1 para texto grande. Verificado nas combinações acima. |
| **Navegação por teclado** | Shadcn já implementa focus management. Todos os elementos focáveis via Tab. |
| **Focus states** | Ring de 3px em `ring` (terra) com offset de 2px. Shadcn `focus-visible` padrão customizado. |
| **Labels em formulários** | Shadcn `Label` + `Input` associados. Nunca placeholder-only. |
| **Mensagens de erro** | `aria-live="polite"` via Shadcn form patterns. Texto descritivo. |
| **Touch targets** | Mínimo 44x44px. Botões com `min-h-[48px]`. |
| **Alt text** | `next/image` com `alt` descritivo obrigatório. Decorativas: `alt=""`. |
| **Landmarks** | `<header>`, `<nav>`, `<main>`, `<footer>` em `layout.tsx`. |
| **Idioma** | `<html lang="pt-BR">` no root layout. |
| **Skip link** | Primeiro elemento focável: "Ir para o conteúdo" → `#main-content`. |

---

## 6. Integração Técnica

### 6.1 Substack RSS → Blog

**Estratégia:** Fetch do RSS feed do Substack, parse com `substack-feed-api`, renderização no layout da marca via ISR.

```
Substack (rizomatravessia.substack.com)
    │
    │ publica post
    ▼
RSS Feed (rizomatravessia.substack.com/feed)
    │
    │ fetch + parse (substack-feed-api)
    ▼
Next.js ISR (revalidate: 3600) ← revalida a cada 1 hora
    │
    ├── /blog (listagem) → cards com título, excerpt, data
    └── /blog/[slug] (artigo) → conteúdo HTML completo estilizado com prose
```

**Dados retornados pelo RSS:**
- `title` — título do post
- `description` — excerpt/resumo
- `link` — URL original no Substack
- `pubDate` — data de publicação
- `content` — HTML completo do post (via `content:encoded`)

**Geração de slugs:** A partir do `link` do Substack (`/p/nome-do-post`), extrair o slug para rotas locais.

**Fallback:** Se o RSS falhar, mostrar mensagem "Visite nosso blog no Substack" com link direto.

**SEO dinâmico por post:**
```ts
// app/blog/[slug]/page.tsx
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

### 6.2 Newsletter Subscription

**Abordagem:** O formulário de captura de e-mail no site submete diretamente para o Substack.

**Opções técnicas (em ordem de preferência):**

1. **Substack embed iframe** — Mais simples. Embed do formulário de inscrição do Substack dentro de um wrapper estilizado.
2. **POST direto** — Submeter para o endpoint de subscribe do Substack (`rizomatravessia.substack.com/api/v1/free?...`) via client-side fetch.
3. **Redirect** — Botão "Assinar" que abre `rizomatravessia.substack.com/subscribe` em nova aba.

**Recomendação:** Opção 1 para o formulário inline (Home + Blog). Opção 2 para o formulário da página /guia (experiência mais integrada). Opção 3 como fallback.

### 6.3 Calendly Embed

```bash
npm install react-calendly
```

```tsx
// components/CalendlyEmbed.tsx
import { InlineWidget } from 'react-calendly'

export function CalendlyEmbed() {
  return (
    <InlineWidget
      url="https://calendly.com/flavia-rizomatravessia"
      styles={{ minWidth: '320px', height: '630px' }}
      pageSettings={{
        backgroundColor: 'F5F0E8',      // creme
        primaryColor: '5A6B4A',          // musgo
        textColor: '2D2A26',             // texto
      }}
    />
  )
}
```

**Fallback:** Se o widget não carregar, mostrar link direto para Calendly.

### 6.4 SEO Infrastructure

```
Arquivo                 Gerado por                  Conteúdo
─────────────────────────────────────────────────────────────────
sitemap.xml            next-sitemap ou App Router    Todas as rotas estáticas + posts dinâmicos do blog
robots.txt             metadata API                  Allow: / | Sitemap: https://rizomatravessia.com/sitemap.xml
JSON-LD                Por página (layout.tsx)       Organization, Person, Article (blog), Service
OG Images              Por página (metadata)         Título + branding para compartilhamento social
Meta tags              generateMetadata()            title, description, keywords, canonical, og:*, twitter:*
```

**JSON-LD exemplo (Home):**
```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Rizoma Travessia",
  "description": "Esquizoanálise online para brasileiros",
  "provider": {
    "@type": "Person",
    "name": "Flávia",
    "jobTitle": "Esquizoanalista",
    "address": { "@type": "PostalAddress", "addressLocality": "Barcelona" }
  },
  "areaServed": "Worldwide",
  "availableLanguage": "Portuguese"
}
```

### 6.5 Image Optimization

```tsx
// Todas as imagens via next/image
import Image from 'next/image'

<Image
  src="/images/flavia-retrato.jpg"
  alt="Flávia, esquizoanalista, em retrato natural"
  width={280}
  height={350}
  priority              // LCP — hero images
  placeholder="blur"    // LQIP automático
  blurDataURL="..."     // gerado no build
/>
```

**Formato:** Next.js serve WebP/AVIF automaticamente. Imagens originais em JPEG de alta qualidade no `/public/images/`.

### 6.6 Analytics

- **Vercel Analytics:** Instalação via `@vercel/analytics` — Web Vitals, pageviews, referrers. Gratuito no Hobby.
- **Google Search Console:** Verificação via meta tag ou DNS record. Monitoramento de indexação e keywords.
- **Vercel Speed Insights:** Core Web Vitals em produção.

---

## 7. Análise de Trade-Offs

### 7.1 Plataforma: Site Próprio (Next.js + Vercel) vs. Substack-Only

```
Decisão escolhida: Site próprio em Next.js + Vercel + Substack como motor de conteúdo
Otimiza para: Controle total sobre UX, branding, SEO, performance e experiência do visitante
Trade-off: Requer desenvolvimento (Rodrigo) e manutenção do código. Flávia não edita o site diretamente.
Alternativas consideradas:
  - Substack como hub central → Rejeitado: limitação severa de customização visual,
    navegação e layout. Sem controle sobre meta tags, structured data, ou design system.
    O posicionamento da Flávia é único — merece uma presença digital à altura.
  - WordPress + tema custom → Rejeitado: custo de hospedagem mensal, manutenção de
    segurança/updates, curva de aprendizado. Overkill para um site editorial simples.
  - Site estático HTML/CSS → Rejeitado: sem ISR para blog dinâmico, sem optimização
    de imagem, sem framework reativo. Difícil de manter e expandir.
Mitigação: Flávia escreve conteúdo no Substack (interface que ela conhece). O site
puxa automaticamente via RSS. Para mudanças no site, Rodrigo faz deploy via GitHub.
Custo: ~12€/ano (domínio). Hospedagem gratuita (Vercel Hobby).
```

### 7.2 Navegação: Top Nav com CTA Destacado

```
Decisão escolhida: Navegação horizontal no topo com 4 links + botão CTA
Otimiza para: Clareza, discoverability, conversão (CTA sempre visível)
Trade-off: Espaço limitado para expansão futura (curso, loja, etc.)
Alternativas consideradas:
  - Sidebar navigation → Rejeitado: padrão de SaaS/dashboard, não de site editorial.
    Jakob's Law: visitantes esperam nav no topo para sites de serviço.
  - Mega menu → Rejeitado: excesso para 4-5 páginas. Hick's Law.
  - Footer-only → Rejeitado: viola Recognition over Recall.
Implementação: Shadcn NavigationMenu (desktop) + Sheet (mobile drawer).
```

### 7.3 Lead Magnet: Formulário de Campo Único

```
Decisão escolhida: Formulário com apenas campo de e-mail
Otimiza para: Taxa de conversão máxima (menos friction = mais leads)
Trade-off: Sem personalização no primeiro e-mail (não sabe o nome)
Alternativas consideradas:
  - E-mail + Nome → Rejeitado: cada campo adicional reduz conversão em ~11%.
    No estágio zero de audiência, volume é mais importante.
  - Multi-step → Rejeitado: complexidade injustificável para lead magnet simples.
Mitigação: Capturar nome no primeiro e-mail da sequência.
```

### 7.4 Sales Page: Long-Form com Múltiplos CTAs

```
Decisão escolhida: Página longa (long-form) com CTA repetido 3 vezes
Otimiza para: Resolução de objeções sequencial + conversão em diferentes estágios
Trade-off: Página longa pode causar fadiga em mobile
Alternativas consideradas:
  - Página curta com pop-up → Rejeitado: pop-ups são anti-pattern.
  - VSL (vídeo) → Rejeitado: requer produção, não viável na Fase 1.
Mitigação: Seções com headings escaneáveis. Sticky CTA bar no mobile.
```

### 7.5 Booking: Calendly Embed

```
Decisão escolhida: Calendly incorporado (embed) via react-calendly
Otimiza para: Continuidade da experiência, menos drop-off, cores customizáveis
Trade-off: Dependência de widget externo + script de terceiro
Alternativas consideradas:
  - Link direto para Calendly → Rejeitado: redirect causa drop-off.
  - Cal.com (open source) → Viável para futuro, mais controle visual.
  - Formulário próprio → Rejeitado: requer backend completo.
Mitigação: Fallback com link direto. pageSettings customizado com cores da marca.
```

---

## 8. Prioridade de Implementação

### 8.1 Fases de Build

```
FASE 0 — SETUP DO PROJETO (Dia 1)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Tarefa                                  Dependência
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
create-next-app com Tailwind + TypeScript    Nenhuma
Instalar Shadcn/ui + configurar tema         Next.js criado
Configurar Google Fonts (Playfair + Source)  Shadcn configurado
Configurar CSS variables (cores, tokens)     Shadcn configurado
Criar layout.tsx com metadata global         Configurações prontas
Criar componentes base: Nav, Footer, Button  Layout pronto
Configurar Vercel + conectar GitHub          Repo existente
Apontar domínio rizomatravessia.com          Vercel configurado


FASE 1 — CONVERSÃO (Semana 1-2)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Prioridade    Página / Componente     Rota            Dependência
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1          Página de Serviços      /servicos       Componentes base
   2          Calendly Embed          componente      react-calendly
   3          Página de Agendamento   /agendar        Calendly embed
   4          Página Sobre            /sobre          Foto da Flávia
   5          Nav + Footer (global)   layout.tsx      Todas as rotas

Racional: Flávia pode atender imediatamente. Instagram → /servicos → /agendar.
Sem SEO, sem blog, sem lead magnet. Apenas a máquina de conversão.


FASE 2 — CAPTURA (Semana 3-4)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Prioridade    Página / Componente     Rota            Dependência
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6          Lead Magnet PDF         Canva/local     Conteúdo escrito
   7          Formulário de captura   componente      Substack subscribe
   8          Página Lead Magnet      /guia           PDF + formulário
   9          Página Obrigado         /obrigado       /guia pronta
  10          Seção lead magnet Home  /               Formulário pronto
  11          Sequência de e-mails    Substack        Configurar Substack

Racional: Com a conversão no ar, agora capturamos leads.


FASE 3 — TRÁFEGO ORGÂNICO (Semana 5-8)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Prioridade    Página / Componente     Rota            Dependência
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  12          Blog RSS integration    lib/substack    substack-feed-api
  13          Blog listing page       /blog           RSS funcionando
  14          Blog article page       /blog/[slug]    RSS + prose config
  15          SEO Landing (Home)      /               Todas as págs destino
  16          sitemap.xml + robots    infra           Rotas prontas
  17          JSON-LD structured data infra           Metadata definida
  18          Hooks para Instagram    Substack/Canva  Conteúdo de blog

Racional: SEO leva tempo para indexar. Blog e landing page SEO
depois que a conversão funciona garante que tráfego orgânico converta.


FASE 4 — OTIMIZAÇÃO (Contínua, a partir da Semana 8)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Vercel Analytics: monitorar Core Web Vitals, pageviews, bounce rate
- Google Search Console: monitorar indexação, keywords, posição
- A/B test de headlines e CTAs
- Coleta de depoimentos → adicionar prova social (componente Testimonials)
- Artigos adicionais no Substack (aparecem automaticamente no blog)
- Preparação para curso "Desaprender o Tempo" (nova rota /curso)
```

### 8.2 Mapa de Dependências

```
[FASE 0: Setup]
    │
    ├── Next.js + Tailwind + Shadcn + Vercel + Domínio
    │
    ▼
[FASE 1: Conversão]
    │
    ├── /servicos ──→ /agendar (Calendly) ──→ Sessão agendada
    │        ↑              ↑
    │        │              │
    ├── /sobre ─────────────┘
    │
    ▼
[FASE 2: Captura]
    │
    ├── Lead Magnet PDF ──→ /guia ──→ /obrigado
    │                            ↑
    │                            │
    ├── Sequência de e-mails ────┘ (Substack)
    │
    ├── Seção lead magnet na Home /
    │
    ▼
[FASE 3: Tráfego]
    │
    ├── RSS Integration ──→ /blog ──→ /blog/[slug]
    │
    ├── SEO da Home (depende de TODAS as páginas de destino)
    │
    ├── sitemap.xml + robots.txt + JSON-LD
    │
    └── Hooks Instagram (conteúdo derivado do blog)
```

---

## 9. Brief para Direção Criativa

### 9.1 Mood Visual e Tom

**Conceito central:** *Travessia* — não chegada, não partida, mas o movimento entre. O visual deve comunicar fluxo, organicidade, calor terroso. Como raízes se movendo sob a terra. Como água encontrando caminho entre pedras.

**Palavras-chave visuais:**
- Orgânico, não geométrico
- Terroso, não clínico
- Fluido, não rígido
- Acolhedor, não frio
- Poético, não corporativo
- Simples, não minimalista estéril

**Referências de universo visual (não de layout):**
- Texturas de papel, linho, terra
- Elementos botânicos abstratos (não flores literais — mais raízes, rizomas, linhas orgânicas)
- Fotografias em tons quentes, luz natural
- Tipografia serif elegante com presença poética

**O que NÃO fazer (anti-referências):**
- Azul clínico / branco hospitalar / visual de consultório
- Iconografia de "saúde mental" genérica (cabeças com engrenagens, cérebros, neurônios)
- Stock photos de pessoas sorrindo em sofás
- Layout corporativo / SaaS dashboard
- Gradientes vibrantes ou neon
- Ilustrações flat / cartoon
- Visual "tech startup" ou "agência digital"
- Carrosséis ou sliders automáticos

### 9.2 Mensagens-Chave para Ênfase Visual

As seguintes frases devem receber tratamento tipográfico de destaque (display size, serif, posição central):

1. **Home/Hero:** "Você não precisa se encaixar. Precisa inventar outros mundos possíveis."
2. **Sobre:** "Filósofa. Esquizoanalista. Inventora de mundos possíveis."
3. **Serviços:** "Um espaço para inventar outros modos de existir."
4. **Lead Magnet:** "3 perguntas que podem mudar como você entende sua crise."
5. **CTA recurring:** "Se algo aqui ressoou, vamos conversar."

### 9.3 Notas de Layout e UX por Página

| Página | Nota Criativa |
|---|---|
| **Home** | Hero centrado, respiro generoso (96px topo). Fundo com textura sutil (não sólido puro). Seção de citações com `border-left` em ocre — como marcação de caderno. Lead magnet com fundo `creme-light`. |
| **Sobre** | Foto da Flávia é o elemento mais importante. `next/image` com blur placeholder. Narrativa com tipografia generosa (serif headings, body 16px, line-height 1.6). Comparativo visual, não tabela. |
| **Serviços** | Long-form vertical. 64px entre seções. Preço com display grande. Shadcn Accordion para FAQ. CTA final poético. |
| **Blog** | Layout de leitura — max-width 720px, `prose` customizado. Blockquotes com borda ocre. Inline CTA com fundo diferenciado. |
| **Guia** | Página focada — nav reduzida. Layout estreito. Formulário mínimo. Microcopy de confiança. |
| **Obrigado** | Simples, quente. Confirmação clara + convite suave. |
| **Agendar** | Funcional. Calendly em destaque. Info de suporte ao lado. |

### 9.4 Anti-Patterns a Evitar

| Anti-Pattern | Risco no Projeto | Alternativa |
|---|---|---|
| **Carrosséis** | Esconder depoimentos ou conteúdo em slides | Grid estático com citações visíveis |
| **Hamburger no desktop** | Esconder navegação crucial | Nav horizontal com todos os links visíveis |
| **Paredes de texto** | Baixa tolerância em público em crise | Parágrafos 2-3 linhas, headings escaneáveis |
| **Modal overload** | Pop-ups de inscrição, cookies, notificações | Zero modais exceto cookies (discreto) |
| **Botões desabilitados sem explicação** | Formulário com CTA cinza | CTA sempre ativo, validação inline |
| **Controles criativos** | Sliders, toggles não-padrão | Shadcn inputs nativos, reconhecíveis |

### 9.5 Elementos Gráficos Sugeridos

- **Separadores orgânicos**: Linhas curvas sutis ou `<Separator>` do Shadcn com opacidade baixa e cor areia.
- **Ícones**: Phosphor Icons (estilo "regular" ou "duotone") — orgânicos, não geométricos.
- **Padrão de fundo sutil**: Textura de papel/linho com opacidade ~5% no background creme. Não competir com o conteúdo.
- **Fotografia**: Tons quentes, luz natural, movimento/travessia. Nunca: consultório, filtro frio.

---

## Notas Finais

### Sobre Autonomia de Conteúdo

Flávia escreve no Substack — a interface que ela já conhece. O site puxa automaticamente. Para mudanças estruturais no site (novas páginas, componentes), Rodrigo faz commit + push via GitHub e o Vercel deploya automaticamente. Zero servidor para gerenciar.

### Sobre Métricas e Iteração

- **Semana 2:** Taxa de conversão do lead magnet. Se <15%, revisar copy e layout do /guia.
- **Semana 4:** Taxa de abertura dos e-mails. Se <30%, revisar subject lines.
- **Mês 2:** Posição SEO. Se sem indexação, revisar meta tags e structured data.
- **Mês 3:** Primeiro ciclo de depoimentos para prova social.

### Sobre Custos

| Item | Custo | Frequência |
|---|---|---|
| Vercel Hobby | Grátis | — |
| Domínio rizomatravessia.com | ~12€ | Anual |
| Substack | Grátis | — |
| Calendly Free | Grátis | — |
| Google Fonts | Grátis | — |
| **Total** | **~12€/ano** | |

---

*Documento produzido com base na skill `ux-strategist-designer` aplicada ao contexto do projeto Rizoma Travessia. Metodologia: Why Before What — problema antes do pixel. Stack: Next.js + Tailwind + Shadcn/ui + Vercel.*
