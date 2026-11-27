import Link from "next/link";

const STACK_CHIPS = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS v4",
  "Material Design 3",
];

export default function OMniePage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-12 sm:py-16">
      <section className="md-card-elevated rounded-[28px] p-8 sm:p-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-on-primary shadow-sm">
              OM
            </div>
            <div>
              <span className="inline-block rounded-full bg-secondary-container px-3 py-1 text-xs font-semibold text-on-secondary-container">
                Podstrona informacyjna
              </span>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
                O mnie
              </h1>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-full bg-primary-container px-5 text-sm font-medium text-on-primary-container transition-all hover:brightness-95 sm:self-center"
          >
            <span aria-hidden="true">←</span>
            Strona główna
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-surface-container-high p-5">
            <h2 className="text-sm font-semibold text-on-surface">
              O tej sekcji
            </h2>
            <p className="mt-2 text-sm leading-6 text-on-surface-variant">
              To dedykowana podstrona{" "}
              <code className="rounded bg-surface-container px-1.5 py-0.5 font-mono text-xs text-on-surface">
                /o-mnie
              </code>{" "}
              utworzona w App Routerze Next.js, korzystająca ze wspólnego paska
              nawigacji i spójnego motywu Material Design 3.
            </p>
          </div>

          <div className="rounded-2xl bg-surface-container-high p-5">
            <h2 className="text-sm font-semibold text-on-surface">
              Technologie
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {STACK_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-outline bg-surface-container px-3 py-1 text-xs font-medium text-on-surface-variant"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
