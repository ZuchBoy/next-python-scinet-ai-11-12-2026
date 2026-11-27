import Link from "next/link";

const FRAMEWORKS = [
  {
    name: "Next.js 16",
    badge: "Full-stack / App Router",
    description:
      "Framework webowy oparty na Reactcie, który odpowiada za routing między podstronami, renderowanie po stronie serwera i optymalizację całej aplikacji.",
  },
  {
    name: "React 19",
    badge: "Interfejs użytkownika",
    description:
      "Biblioteka do budowania interfejsu użytkownika z komponentów serwerowych oraz klienckich, stanowiąca fundament wszystkich widoków aplikacji.",
  },
  {
    name: "Tailwind CSS 4",
    badge: "Stylowanie / Material 3",
    description:
      "Framework CSS typu utility-first, który w połączeniu ze zmiennymi motywów pozwala tworzyć spójny wygląd w stylu Material Design 3 bezpośrednio w komponentach.",
  },
];

export default function TechnologiePage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-12 sm:py-16">
      <section className="md-card-elevated rounded-[28px] p-8 sm:p-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-block rounded-full bg-secondary-container px-3 py-1 text-xs font-semibold text-on-secondary-container">
              Stack technologiczny
            </span>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
              Użyte technologie
            </h1>
          </div>

          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-full bg-primary-container px-5 text-sm font-medium text-on-primary-container transition-all hover:brightness-95 sm:self-center"
          >
            <span aria-hidden="true">←</span>
            Strona główna
          </Link>
        </div>

        <ul className="mt-8 grid gap-4">
          {FRAMEWORKS.map((framework) => (
            <li
              key={framework.name}
              className="rounded-2xl border border-outline bg-surface-container-high p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-on-surface">
                  {framework.name}
                </h2>
                <span className="rounded-full bg-primary-container px-3 py-1 text-xs font-medium text-on-primary-container">
                  {framework.badge}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                {framework.description}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
