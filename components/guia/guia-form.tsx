"use client";

import { useRouter } from "next/navigation";
import EmailCaptureForm from "@/components/email-capture-form";

export default function GuiaForm() {
  const router = useRouter();

  return (
    <EmailCaptureForm
      source="guia"
      onSuccess={() => router.push("/obrigado")}
    />
  );
}
