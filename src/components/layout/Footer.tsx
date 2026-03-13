import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-brand-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="order-1 md:order-3 md:max-w-xs">
            <h3 className="mb-4 text-lg font-semibold">Kontakt</h3>
            <address className="not-italic">
              <p>Priemyselná zóna</p>
              <p>Bratislava</p>
              <p className="mt-2">
                <a
                  href="mailto:info@colorplus.sk"
                  className="text-white/90 hover:text-white"
                >
                  info@colorplus.sk
                </a>
              </p>
              <p className="mt-1">
                <a
                  href="tel:+421900000000"
                  className="text-white/90 hover:text-white"
                >
                  +421 900 000 000
                </a>
              </p>
            </address>
          </div>

          <div className="order-1 md:order-2 md:max-w-xs">
            <h3 className="mb-4 text-lg font-semibold">O nás</h3>
            <p className="text-sm text-white/90">
              Colorplus je spoľahlivý partner pre developerov, správcov budov a
              logistické parky. Ponúkame profesionálne maliarske práce pre B2B
              sektor.
            </p>
            <p className="mt-4 text-xl font-bold">Colorplus</p>
          </div>

          <div className="order-3 md:order-2 md:max-w-xs">
            <h3 className="mb-4 text-lg font-semibold">Rýchle odkazy</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="/sluzby"
                  className="text-white/90 hover:text-white"
                >
                  Služby
                </Link>
              </li>
              <li>
                <Link
                  href="/referencie"
                  className="text-white/90 hover:text-white"
                >
                  Referencie
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/20 pt-8 text-center text-sm text-white/70">
          © {new Date().getFullYear()} Colorplus. Všetky práva vyhradené.
        </div>
      </div>
    </footer>
  );
}
