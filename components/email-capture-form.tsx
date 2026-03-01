"use client";

import { FormEvent, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "loading" | "error" | "success";

interface EmailCaptureFormProps {
  /** Label displayed on the submit button */
  buttonLabel?: string;
  /** Small privacy text below the form */
  microcopy?: string;
  /** Tracking identifier sent alongside the email, e.g. "home", "guia" */
  source?: string;
  /** Called after a successful submission */
  onSuccess?: () => void;
  className?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailCaptureForm({
  buttonLabel = "Quero receber o guia",
  microcopy = "Sem spam. Cancele quando quiser.",
  source = "unknown",
  onSuccess,
  className,
}: EmailCaptureFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const inputId = useId();

  const substackUrl =
    process.env.NEXT_PUBLIC_SUBSTACK_URL ??
    "https://rizomatravessia.substack.com";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Client-side validation
    if (!EMAIL_REGEX.test(email)) {
      setStatus("error");
      setErrorMessage("Por favor, insira um e-mail valido.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch(`${substackUrl}/api/v1/free`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          first_url: window.location.href,
          source,
        }),
      });

      if (response.ok) {
        setStatus("success");
        onSuccess?.();
      } else {
        setStatus("error");
        setErrorMessage("Algo deu errado. Tente novamente.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Algo deu errado. Tente novamente.");
    }
  }

  if (status === "success" && !onSuccess) {
    return (
      <div className={cn("text-center", className)}>
        <p className="text-body font-semibold text-foreground">
          Pronto! Verifique seu e-mail.
        </p>
        <p className="text-body-sm text-muted-foreground mt-1">
          Enviamos o guia para{" "}
          <span className="font-medium text-foreground">{email}</span>.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex flex-col gap-3", className)}
      noValidate
    >
      <Label htmlFor={inputId} className="sr-only">
        Seu melhor e-mail
      </Label>

      <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
        <Input
          id={inputId}
          type="email"
          placeholder="Seu melhor e-mail"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") {
              setStatus("idle");
              setErrorMessage("");
            }
          }}
          disabled={status === "loading"}
          aria-invalid={status === "error"}
          aria-describedby={
            status === "error" ? `${inputId}-error` : undefined
          }
          className="flex-1"
        />

        <Button
          type="submit"
          disabled={status === "loading"}
          aria-disabled={status === "loading"}
          className="shrink-0"
        >
          {status === "loading" ? (
            <span className="flex items-center gap-2">
              <svg
                className="h-4 w-4 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Enviando...
            </span>
          ) : (
            buttonLabel
          )}
        </Button>
      </div>

      {/* Error message */}
      {status === "error" && errorMessage && (
        <p
          id={`${inputId}-error`}
          role="alert"
          aria-live="polite"
          className="text-destructive text-body-sm"
        >
          {errorMessage}
        </p>
      )}

      {/* Microcopy */}
      <p className="text-caption text-muted-foreground">{microcopy}</p>

      {/* Fallback link */}
      {status === "error" && (
        <p className="text-body-sm text-muted-foreground">
          Ou inscreva-se diretamente no{" "}
          <a
            href={`${substackUrl}/subscribe`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground transition-colors"
          >
            Substack
          </a>
          .
        </p>
      )}
    </form>
  );
}
