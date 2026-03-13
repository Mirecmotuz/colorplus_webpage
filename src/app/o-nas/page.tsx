import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "O nás | Colorplus",
  description:
    "Spoľahlivý partner v profesionálnych maliarskych a natieračskych prácach pre komerčný a priemyselný sektor.",
};

export default function ONasPage() {
  return (
    <main className="px-4 py-12 md:px-6 md:py-16">
      <article className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-3xl font-bold text-brand-primary md:text-4xl">
          O spoločnosti Colorplus
        </h1>

        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-foreground">
            História
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Colorplus je etablovaný partner v oblasti profesionálnych maliarskych
            a natieračskych prác pre komerčný a priemyselný sektor. Od začiatku
            sa špecializujeme na väčšie projekty – od logistických parkov cez
            výrobné haly až po administratívne budovy. Naše skúsenosti a kapacity
            umožňujú realizovať aj komplexné zakázky v presne stanovovaných
            termínoch.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-foreground">
            Naše hodnoty
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Spoľahlivosť, transparentnosť a dodržiavanie záväzkov sú pre nás
            základom. Pri každom projekte dbáme na kvalitu materiálov, odbornú
            prípravu a bezpečnosť práce (BOZP). S investorom a hlavným
            zhotoviteľom úzko spolupracujeme, aby sme minimalizovali kolízie a
            dodržali harmonogram.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-foreground">
            Prečo si vybrať nás pre veľké projekty
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Disponujeme personálom a technickým vybavením pre prácu vo výškach,
            certifikáciami pre management kvality a dlhoročnými skúsenosťami s
            developer-mi, správcami budov a logistickými operátormi. Pri väčších
            zakázkach poskytujeme detailnú dokumentáciu, protokoly o skúškach a
            záručné listy. Ak hľadáte spoľahlivého partnera pre rozsiahle
            maliarske a natieračské práce, radi vás poznáme.
          </p>
        </section>
      </article>
    </main>
  );
}
