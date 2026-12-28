import type { Metadata } from "next";
import { EmailForm } from "@/components/EmailForm";
import { PageView } from "@/components/PageView";
import { MODULES, OPTIONS } from "@/lib/course";

export const metadata: Metadata = {
  title: "The Path Course: what each part covers | Judah Becker",
  description:
    "Six parts, with short videos, a printable workbook and one live call a week in the group options.",
};

export default function CoursePage() {
  return (
    <main>
      <PageView page="course" />
      <section className="bg-sky">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
          <h1 className="max-w-4xl font-display text-5xl font-bold leading-none sm:text-7xl">
            What each part of the course covers
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-snug">
            Three parts work on you. Three parts take it to the people around you. The videos run
            15 to 20 minutes, and every part has its own worksheet.
          </p>
          <a href="#seat" className="btn btn-main mt-7">
            Save a seat
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <ol className="trail">
          {MODULES.map((m, i) => (
            <li key={m.title}>
              <span aria-hidden className="trail-mark font-display">
                {i + 1}
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight">{m.title}</h2>
              <p className="mt-1 text-xl leading-snug">{m.line}</p>
              <p className="mt-2">{m.more}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="cohort" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
        <h2 className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl">Three ways to take it</h2>
        <div className="mt-6 grid border-t-4 border-navy md:grid-cols-3">
          {OPTIONS.map((o) => (
            <div
              key={o.name}
              className="border-b border-navy/30 py-6 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <div className="flex items-baseline justify-between gap-4 md:block">
                <h3 className="font-display text-2xl font-semibold">{o.name}</h3>
                <p className="font-display text-4xl font-bold">{o.price}</p>
              </div>
              <p className="mt-2 font-semibold">{o.line}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-clay">
                {o.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="seat" className="bg-dusk">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl">
              Save a seat in the first group.
            </h2>
            <p className="mt-4">
              There are 40 seats. You pay nothing now, and you pick one of the three options only
              when the start date is set.
            </p>
          </div>
          <EmailForm kind="seat" />
        </div>
      </section>
    </main>
  );
}
