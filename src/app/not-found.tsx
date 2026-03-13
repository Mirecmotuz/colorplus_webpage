import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <h1 className="mb-4 text-3xl font-bold text-brand-primary md:text-4xl">
        404 – Stránka nebola nájdená
      </h1>
      <p className="mb-8 max-w-md text-center text-muted-foreground">
        Hľadaný obsah už pravdepodobne neexistuje alebo bola zadaná zlá adresa.
      </p>
      <Button asChild>
        <Link href="/">Späť na hlavnú stránku</Link>
      </Button>
    </main>
  );
}
