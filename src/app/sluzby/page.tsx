import { SERVICES, FAQ_ITEMS } from "@/lib/data";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Warehouse,
  Settings,
  Building2,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Warehouse,
  Settings,
  Building2,
};

export default function SluzbyPage() {
  return (
    <main className="px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-4 text-3xl font-bold text-brand-primary md:text-4xl">
          Naše B2B maliarske služby
        </h1>
        <p className="mb-12 text-lg text-muted-foreground">
          Ponúkame komplexné maliarske a natieračské práce pre priemyselné objekty,
          logistické parky a administratívne budovy. Sme spoľahlivý partner pre
          developerov a správcov nehnuteľností.
        </p>

        <section>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = iconMap[service.iconName] ?? Warehouse;
              return (
                <Card key={service.id}>
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-brand-primary text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {service.longDescription}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="mt-16 border-t border-border pt-16">
          <h2 className="mb-8 text-2xl font-bold text-brand-primary md:text-3xl">
            Často kladené otázky (FAQ)
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </div>
    </main>
  );
}
