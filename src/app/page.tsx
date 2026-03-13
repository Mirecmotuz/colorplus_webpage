import Link from "next/link";
import { ZapIcon, AwardIcon, WarehouseIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    icon: ZapIcon,
    title: "Rýchlosť",
    description: "Dodržiavame termíny aj pri rozsiahlych projektoch. Mobilizujeme viac tímov pri potrebe.",
  },
  {
    icon: AwardIcon,
    title: "Kvalita",
    description: "Certifikované materiály, protokoly o skúškach a záručné listy pre väčšie zakázky.",
  },
  {
    icon: WarehouseIcon,
    title: "Kapacity",
    description: "Skúsenosti s priemyselnými halami, logistickými parkmi a administratívnymi budovami.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold text-brand-primary md:text-4xl lg:text-5xl">
            Profesionálne maliarske práce pre komerčné a priemyselné objekty
          </h1>
          <p className="mt-4 text-lg text-foreground md:text-xl">
            Sme Colorplus. Spoľahlivý partner pre developerov, správcov budov a
            logistické centrá.
          </p>
          <div className="mt-8 flex w-full flex-col gap-4 sm:flex-row sm:w-auto">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/kontakt">Nezáväzná cenová ponuka</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link href="/referencie">Naše referencie</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30 px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-2xl font-bold text-brand-primary md:text-3xl">
            Prečo Colorplus
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="flex flex-col items-start gap-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-primary text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
