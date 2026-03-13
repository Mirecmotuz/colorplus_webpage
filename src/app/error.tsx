"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <h1 className="mb-4 text-2xl font-bold text-brand-primary">
        Chyba načítania
      </h1>
      <p className="mb-8 max-w-md text-center text-muted-foreground">
        Nepodarilo sa načítať dáta. Prosím, skúste stránku obnoviť alebo nás
        kontaktujte priamo.
      </p>
      <Button onClick={reset}>Obnoviť stránku</Button>
    </main>
  );
}
