import Link from "next/link";

const STEPS = [
  { n: 1, href: "/#guide", label: "The free guide" },
  { n: 2, href: "/#book", label: "The book" },
  { n: 3, href: "/course", label: "The course" },
  { n: 3, href: "/faithcations", label: "A Faithcation" },
  { n: 4, href: "/ministry", label: "Your own ministry" },
];

/** Closes each step page: where this page sits on the path, and the way to the others. */
export function PathSteps({ here }: { here: string }) {
  return (
    <nav aria-label="Steps on The Path" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <h2 className="font-display text-3xl font-bold leading-tight">Every step on The Path</h2>
      <ol className="mt-4 grid border-t-2 border-navy sm:grid-cols-5">
        {STEPS.map((s) => {
          const current = s.href === here;
          return (
            <li key={s.href} className="border-b border-navy/30 sm:border-b-0">
              <Link
                href={s.href}
                aria-current={current ? "page" : undefined}
                className={`flex min-h-14 items-center gap-3 py-3 sm:h-full sm:flex-col sm:items-start sm:gap-1 sm:pr-4 ${
                  current ? "font-semibold" : "underline-offset-4 hover:underline"
                }`}
              >
                <span
                  className={`rounded-full px-3 font-display text-lg font-semibold ${
                    current ? "bg-clay text-white" : "border border-navy/50"
                  }`}
                >
                  Step {s.n}
                </span>
                <span>
                  {s.label}
                  {current && <span className="font-normal"> (this page)</span>}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
