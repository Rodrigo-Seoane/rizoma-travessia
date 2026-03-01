"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { InlineWidget } from "react-calendly";

/** Fallback UI shown when the Calendly widget fails to load */
function CalendlyFallback({ url }: { url: string }) {
  return (
    <div className="flex flex-col items-center gap-4 py-12 text-center">
      <p className="text-body text-muted-foreground">
        Nao foi possivel carregar o agendamento.
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-body font-medium text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
      >
        Abrir agendamento no Calendly
      </a>
    </div>
  );
}

/** Error boundary to catch render-time errors from the Calendly widget */
class CalendlyErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("CalendlyEmbed error:", error, info);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export default function CalendlyEmbed() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL!;

  return (
    <CalendlyErrorBoundary fallback={<CalendlyFallback url={calendlyUrl} />}>
      <div className="min-h-[630px]">
        <InlineWidget
          url={calendlyUrl}
          styles={{ minWidth: "100%", height: "630px" }}
          pageSettings={{
            primaryColor: "4E6339",
            textColor: "2D2922",
            backgroundColor: "F5F0E6",
          }}
        />
      </div>
    </CalendlyErrorBoundary>
  );
}
