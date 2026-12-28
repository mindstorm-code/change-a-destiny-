import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageView } from "@/components/PageView";
import { PathSteps } from "@/components/PathSteps";
import { StepMark } from "@/components/StepMark";
import { TrackedLink } from "@/components/TrackedLink";
import { FAITHCATION_PHONE } from "@/lib/links";

export const metadata: Metadata = {
  title: "Faithcations: travel, rest and serve | Change A Destiny",
  description:
    "A vacation with a purpose. Rest somewhere beautiful, meet local ministers and serve beside them in Mexico, India, Thailand or Cambodia.",
};

/** Every line here comes from Change A Destiny's public Faithcations and Destinations pages. */
const PLACES = [
  {
    name: "Thailand",
    who: "Dr. Kiettiyoh, Susie and Enoch",
    work: [
      "Sila Home, a Christian children’s home in the north that cares for up to 40 young people.",
      "Mercy House, a children’s home whose coffee business helps pay for college.",
      "A Bible school for refugees from Myanmar.",
    ],
  },
  {
    name: "Cambodia",
    who: "Rin",
    work: [
      "Mercy House Village Ministry, based inside the village it serves.",
      "Schooling, music, meals, housing and Bible classes for the families there.",
    ],
  },
  {
    name: "India",
    who: "Chaitanya",
    work: [
      "Work with village leaders across nearly 400 villages.",
      "Wells, gardens, fish ponds and schools, paid for by fundraising.",
    ],
  },
];

const H2 = "font-display text-4xl font-bold leading-[1.05] sm:text-5xl";

export default function FaithcationsPage() {
  return (
    <main>
      <PageView page="faithcations" />

      <section className="bg-sky">
        <div className="mx-auto grid max-w-6xl items-center gap-x-14 gap-y-8 px-5 pb-12 pt-8 sm:px-8 md:grid-cols-[1fr_1.15fr] md:py-16">
          <div>
            <StepMark n={3} />
            <h1 className="font-display text-5xl font-bold leading-none sm:text-7xl">
              Rest somewhere beautiful. Serve while you&rsquo;re there.
            </h1>
            <p className="mt-5 max-w-xl text-xl leading-snug">
              A Faithcation is a vacation with a purpose. You travel with Change A Destiny, meet local
              ministers, and serve beside them.
            </p>
            <a href="#ask" className="btn btn-main mt-7">
              Ask about a trip
            </a>
          </div>
          <Image
            src="/images/faithcation-sunset.jpg"
            alt="Two people sit close together under a beach umbrella, watching the sun go down over the sea."
            width={1600}
            height={1039}
            priority
            sizes="(min-width: 768px) 600px, 100vw"
            className="w-full rounded-md object-cover"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_1.35fr] md:gap-14">
        <h2 className={H2}>Part vacation, part visit with people doing the work.</h2>
        <div className="space-y-5 text-xl leading-snug">
          <p>
            <strong>You rest.</strong> It&rsquo;s still a vacation. Time to recharge is part of the
            trip.
          </p>
          <p>
            <strong>You meet people.</strong> You spend time with local ministers and the people they
            serve.
          </p>
          <p>
            <strong>You serve.</strong> Groups visit villages, children&rsquo;s homes and job-training
            programs, and help the people who run them.
          </p>
          <p>
            <strong>You learn both ways.</strong> You bring what you have, and you learn from the
            people you came to help.
          </p>
        </div>
      </section>

      <section className="bg-dusk">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <h2 className={H2}>Where trips go, and who is there</h2>
          <div className="mt-8 border-t-4 border-navy">
            {PLACES.map((p) => (
              <div
                key={p.name}
                className="grid gap-x-14 gap-y-3 border-b border-navy/30 py-7 md:grid-cols-[1fr_1.9fr]"
              >
                <div>
                  <h3 className="font-display text-4xl font-bold leading-none">{p.name}</h3>
                  <p className="mt-2">With {p.who}</p>
                </div>
                <ul className="list-disc space-y-2 pl-5 marker:text-clay">
                  {p.work.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="grid gap-x-14 gap-y-3 py-7 md:grid-cols-[1fr_1.9fr]">
              <h3 className="font-display text-4xl font-bold leading-none">Mexico</h3>
              <p>Trips go here too. Ask what is planned and who you would meet.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="ask" className="on-dark bg-navy text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className={H2}>Ask about a trip.</h2>
            <p className="mt-5 text-xl leading-snug">
              No dates are posted right now. Call or text Change A Destiny, say which country
              interests you, and ask what is coming up.
            </p>
            <TrackedLink href={FAITHCATION_PHONE.href} step="faithcation-click" className="btn btn-light mt-7">
              Call or text {FAITHCATION_PHONE.shown}
            </TrackedLink>
            <p className="mt-3">
              Would you rather write?{" "}
              <Link href="/contact" className="link inline-flex min-h-11 items-center">
                Send a message
              </Link>
            </p>
          </div>
          <div>
            <h3 className="font-display text-3xl font-semibold leading-tight">
              Get these in writing before you pay
            </h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-leaf">
              <li>The dates, and how many people are going.</li>
              <li>The full price, and whether it covers flights, rooms, meals and insurance.</li>
              <li>What happens to your money if you cancel, or if the trip is cancelled.</li>
              <li>The passport, visa and health papers you need.</li>
              <li>Safety plans, and the rules for visiting children&rsquo;s homes and taking photos.</li>
            </ul>
            <p className="mt-5">You can&rsquo;t book or pay for a trip on this website.</p>
          </div>
        </div>
      </section>

      <PathSteps here="/faithcations" />
    </main>
  );
}
