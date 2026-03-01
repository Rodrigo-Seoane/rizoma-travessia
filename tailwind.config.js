/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./src/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        /* Content-first layout sizes from the PRD */
        sm: "640px",
        md: "768px",
        lg: "960px",   /* wide: grids, cards */
        xl: "960px",   /* cap at 960 — this is not a SaaS dashboard */
        "2xl": "960px",
      },
    },
    extend: {
      /* ─── Max-widths matching PRD layout specs ─────────── */
      maxWidth: {
        narrow: "560px",   /* forms, landing pages, focused CTAs */
        content: "720px",  /* reading text, articles, blog prose */
        wide: "960px",     /* grids, card layouts */
        hero: "800px",     /* hero sections */
      },

      /* ─── Colors — all via CSS variables ───────────────── */
      colors: {
        border:      "hsl(var(--border))",
        input:       "hsl(var(--input))",
        ring:        "hsl(var(--ring))",
        background:  "hsl(var(--background))",
        foreground:  "hsl(var(--foreground))",
        primary: {
          DEFAULT:    "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT:    "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT:    "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT:    "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT:    "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT:    "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT:    "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        /* ── Extended brand palette ── */
        mauve: {
          DEFAULT:    "hsl(var(--mauve))",
          foreground: "hsl(var(--mauve-foreground))",
        },
        sage: {
          DEFAULT:    "hsl(var(--sage))",
          foreground: "hsl(var(--sage-foreground))",
        },
        rosa: {
          DEFAULT:    "hsl(var(--rosa))",
          foreground: "hsl(var(--rosa-foreground))",
        },
      },

      /* ─── Border radius ────────────────────────────────── */
      borderRadius: {
        lg:   "var(--radius)",
        md:   "calc(var(--radius) - 2px)",
        sm:   "calc(var(--radius) - 4px)",
        xl:   "calc(var(--radius) + 4px)",
        "2xl": "calc(var(--radius) + 8px)",
      },

      /* ─── Typography ───────────────────────────────────── */
      fontFamily: {
        /* Serif: Playfair Display — elegant, organic, poetic.
           Used for headings, display text, and blog article titles.
           Matches the hand-drawn, artistic quality of the artwork. */
        serif: [
          "var(--font-serif)",
          "Playfair Display",
          "ui-serif",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "serif",
        ],

        /* Sans: Source Sans 3 — warm humanist sans-serif.
           Used for body text, UI elements, navigation, CTAs.
           Legible and approachable, not cold or corporate. */
        sans: [
          "var(--font-sans)",
          "Source Sans 3",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },

      /* ─── Custom type scale (from PRD) ─────────────────── */
      fontSize: {
        /* Display sizes — serif, for heroes and page titles */
        "display": ["2.5rem", { lineHeight: "1.2", fontWeight: "700" }],
        "display-sm": ["2rem", { lineHeight: "1.25", fontWeight: "700" }],

        /* Heading sizes — serif */
        "heading-lg": ["1.75rem", { lineHeight: "1.3", fontWeight: "600" }],
        "heading-md": ["1.375rem", { lineHeight: "1.35", fontWeight: "600" }],
        "heading-sm": ["1.125rem", { lineHeight: "1.4", fontWeight: "600" }],

        /* Body sizes — sans */
        "body-lg": ["1.125rem", { lineHeight: "1.6", fontWeight: "400" }],
        "body": ["1rem", { lineHeight: "1.6", fontWeight: "400" }],
        "body-sm": ["0.875rem", { lineHeight: "1.5", fontWeight: "400" }],

        /* Caption — sans */
        "caption": ["0.75rem", { lineHeight: "1.4", fontWeight: "400" }],
      },

      /* ─── Spacing helpers ──────────────────────────────── */
      spacing: {
        /* Section spacing from PRD */
        "section": "4rem",       /* 64px — standard section padding */
        "section-lg": "6rem",    /* 96px — hero sections */
        "section-sm": "3rem",    /* 48px — compact sections */
      },

      /* ─── Shadows — soft, organic ──────────────────────── */
      boxShadow: {
        /* Soft, warm shadows that feel hand-made, not digital */
        "card": "0 2px 12px 0 rgba(45, 41, 34, 0.06)",
        "elevated": "0 8px 24px 0 rgba(45, 41, 34, 0.10)",
        "soft": "0 1px 4px 0 rgba(45, 41, 34, 0.04)",
      },

      /* ─── Animations ───────────────────────────────────── */
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        /* Gentle fade-in for sections — organic, not mechanical */
        "fade-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out forwards",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
  ],
};
