import Image from "next/image";
import Link from "next/link";

const HIGHLIGHTS = [
  {
    icon: "/window.svg",
    alt: "Ikona interfejsu",
    title: "Material Design 3",
    description:
      "Tonalne powierzchnie, wyraźna hierarchia typografii i automatyczne wsparcie dla trybu jasnego oraz ciemnego.",
  },
  {
    icon: "/globe.svg",
    alt: "Ikona sieci",
    title: "Szybka nawigacja",
    description:
      "Przejścia między podstronami działają płynnie po stronie klienta bez przeładowywania całej aplikacji.",
  },
  {
    icon: "/file.svg",
    alt: "Ikona kodu",
    title: "Gotowe pod rozbudowę",
    description:
      "Przejrzysta struktura Next.js App Router ułatwia dodawanie kolejnych widoków i integrację z backendem.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-6 py-12 sm:py-16">
      <section className="md-card-elevated relative overflow-hidden rounded-[28px] p-8 sm:p-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary-container px-3.5 py-1.5 text-xs font-semibold text-on-secondary-container">
            <span className="h-2 w-2 rounded-full bg-current" />
            Material You • Next.js
          </span>
          <Image
            className="h-4 w-auto opacity-80 dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
        </div>

        <h1 className="max-w-xl text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl sm:leading-tight">
          Nowoczesny interfejs w stylu{" "}
          <span className="text-primary">Material Design</span>
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-7 text-on-surface-variant sm:text-lg">
          Przejrzysta paleta tonalna, karty z subtelną głębią oraz płynna
          nawigacja pomiędzy stroną główną i podstroną{" "}
          <code className="rounded-lg bg-surface-container-high px-2 py-0.5 font-mono text-[0.9em] text-on-surface">
            /o-mnie
          </code>
          .
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/o-mnie"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary shadow-sm transition-all hover:brightness-110 active:scale-[0.99]"
          >
            O mnie
            <span aria-hidden="true">→</span>
          </Link>

          <a
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary-container px-5 text-sm font-medium text-on-primary-container transition-all hover:brightness-95"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Dokumentacja Next.js
          </a>

          <a
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-outline-strong px-5 text-sm font-medium text-on-surface transition-colors hover:bg-surface-container-high"
            href="https://vercel.com/templates?framework=next.js"
            target="_blank"
            rel="noopener noreferrer"
          >
            Szablony
          </a>
        </div>
      </section>

      <section aria-label="Cechy motywu" className="grid gap-4 sm:grid-cols-3">
        {HIGHLIGHTS.map((item) => (
          <article
            key={item.title}
            className="md-card flex flex-col gap-3 rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-container">
              <Image
                src={item.icon}
                alt={item.alt}
                width={20}
                height={20}
                className="h-5 w-5 dark:invert"
              />
            </div>
            <h2 className="text-base font-semibold text-on-surface">
              {item.title}
            </h2>
            <p className="text-sm leading-6 text-on-surface-variant">
              {item.description}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
