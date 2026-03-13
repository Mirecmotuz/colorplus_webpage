"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function KontaktPage() {
  return (
    <main className="px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-3xl font-bold text-brand-primary md:text-4xl">
          Kontakt
        </h1>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <Card className="order-1 md:order-1">
            <CardHeader>
              <h2 className="text-xl font-semibold text-foreground">
                Firemné údaje
              </h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-semibold text-foreground">Colorplus s.r.o.</p>
                <p className="text-sm text-muted-foreground">
                  IČO: 12345678 | DIČ: 2021234567
                </p>
              </div>
              <address className="not-italic">
                <p className="font-medium text-foreground">Adresa</p>
                <p className="text-sm text-muted-foreground">
                  Priemyselná zóna
                  <br />
                  Bratislava
                </p>
              </address>
              <div>
                <p className="font-medium text-foreground">Email</p>
                <a
                  href="mailto:info@colorplus.sk"
                  className="text-sm text-brand-primary hover:underline"
                >
                  info@colorplus.sk
                </a>
              </div>
              <div>
                <p className="font-medium text-foreground">Telefón</p>
                <a
                  href="tel:+421900000000"
                  className="text-sm text-brand-primary hover:underline"
                >
                  +421 900 000 000
                </a>
              </div>
            </CardContent>
          </Card>

          <div className="order-2">
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              Napíšte nám
            </h2>
            <form className="flex flex-col gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Meno / Firma</Label>
                <Input id="name" placeholder="Vaše meno alebo názov firmy" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="vas@email.sk"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Telefón</Label>
                <Input id="phone" type="tel" placeholder="+421" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Správa</Label>
                <Textarea
                  id="message"
                  placeholder="Popíšte váš projekt alebo otázku..."
                  rows={5}
                />
              </div>
              <Button type="submit">Odoslať správu</Button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
