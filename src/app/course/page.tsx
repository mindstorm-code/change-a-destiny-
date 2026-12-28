import type { Metadata } from "next";
import { EmailForm } from "@/components/EmailForm";
import { PageView } from "@/components/PageView";
import { PathSteps } from "@/components/PathSteps";
import { StepMark } from "@/components/StepMark";
import { MODULES, OPTIONS } from "@/lib/course";

export const metadata: Metadata = {
  title: "The Path Course: six parts with Judah Becker",
  description:
    "Six parts, with short videos, a printable workbook and one live call a week in the group options.",
};

const H2 = "font-display text-4xl font-bold leading-[1.05] sm:text-5xl";

const QUESTIONS = [
  {
    q: "When does it start?",
    a: "The date is set once the first group fills. It’s capped at 40 people so the live calls stay small enough to talk.",
  },
  {
    q: "What if I need my money back?",
    a: "This site doesn’t take course payments today. You’ll see the terms for refunds and cancelling before anyone asks you to pay.",
  },
  {
    q: "Is this therapy?",
    a: "No. Judah is a licensed therapist, but the course is faith teaching and practice. It doesn’t replace seeing a therapist of your own. If you’re in crisis in the US, call or text 988 now.",
  },
  {
    q: "What if I’ve never heard of Yeshua or the biblical feasts?",
    a: "Yeshua is the Hebrew name of Jesus. You don’t need any background. Part one explains the feasts from the beginning.",
  },
];

export default function CoursePage() {
  return (
    <main>
      <PageView page="course" />
      <section className="bg-sky">
        <div className="mx-auto grid max-w-6xl items-center gap-x-14 gap-y-8 px-5 py-10 sm:px-8 sm:py-16 md:grid-cols-[1.35fr_1fr]">
          <div>
            <StepMark n={3} />
            <h1 className="font-display text-5xl font-bold leading-none sm:text-7xl">
              Learn The Path, one part at a time.
            </h1>
            <p className="mt-5 max-w-xl text-xl leading-snug">
              Three parts work on you. Three parts take it to the people around you. All six come from
              Judah Becker&rsquo;s own teaching.
            </p>
            <a href="#seat" className="btn btn-main mt-7">
              Save a seat
            </a>
            <p className="mt-3">You pay nothing now.</p>
          </div>
          <dl className="border-t-4 border-navy">
            {[
              ["Lessons", "Six parts, with videos of 15 to 20 minutes"],
              ["Practice", "A worksheet for every part"],
              ["Price", `${OPTIONS[0].price}, ${OPTIONS[1].price} or ${OPTIONS[2].price}`],
              ["First group", "40 seats"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-navy/30 py-3.5">
                <dt className="font-semibold">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_1.35fr] md:gap-14">
        <h2 className={H2}>It&rsquo;s for you if you still believe, and you&rsquo;re tired of performing.</h2>
        <div>
          <ul className="list-disc space-y-3 pl-5 text-xl leading-snug marker:text-clay">
            <li>You want habits of prayer that last after the feeling wears off.</li>
            <li>The same hurts and habits keep running your week.</li>
            <li>You want to love the people closest to you better.</li>
            <li>You want to serve, and you need somewhere to start.</li>
          </ul>
          <p className="mt-6">
            The teaching is Christian and Messianic, so it starts with Jesus in His own Hebrew
            setting.
          </p>
        </div>
      </section>

      <section className="bg-dusk">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_1.35fr] md:gap-14">
        <h2 className={H2}>What each part covers</h2>
        <ol className="trail">
          {MODULES.map((m, i) => (
            <li key={m.title}>
              <span aria-hidden className="trail-mark font-display">
                {i + 1}
              </span>
              <h3 className="font-display text-3xl font-semibold leading-tight">{m.title}</h3>
              <p className="mt-1 text-xl leading-snug">{m.line}</p>
              <p className="mt-2">{m.more}</p>
            </li>
          ))}
        </ol>
        </div>
      </section>

      <section id="cohort" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className={H2}>Three ways to take it</h2>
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

      <section id="seat" className="bg-sky">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className={H2}>Save a seat in the first group.</h2>
            <p className="mt-4">
              There are 40 seats. You pay nothing now, and you pick one of the three options only
              when the start date is set.
            </p>
          </div>
          <EmailForm kind="seat" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className={H2}>Before you save a seat</h2>
        <dl className="mt-8 grid gap-x-14 gap-y-9 md:grid-cols-2">
          {QUESTIONS.map((item) => (
            <div key={item.q}>
              <dt className="font-display text-2xl font-semibold leading-tight">{item.q}</dt>
              <dd className="mt-2">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="border-t border-hairline">
        <PathSteps here="/course" />
      </div>
    </main>
  );
}
