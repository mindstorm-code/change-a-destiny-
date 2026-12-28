import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageView } from "@/components/PageView";
import { PathSteps } from "@/components/PathSteps";
import { StepMark } from "@/components/StepMark";

export const metadata: Metadata = {
  title: "Start a ministry of your own | Change A Destiny",
  description:
    "Begin with prayer, join a project, then lead one. See how local ministers work with Change A Destiny, and talk to Judah Becker about yours.",
};

/** The three levels and nine parts of Judah's own chart, "The Path Overview", on his blog. */
const LEVELS = [
  {
    title: "Pray with others",
    line: "Judah calls this being a prayer partner.",
    parts: [
      "Learn to pray sincerely, deeply and from the Bible.",
      "Learn people’s stories, and pray for them with empathy.",
      "Pray with partners for one real project.",
    ],
  },
  {
    title: "Work on a project",
    line: "Now you’re a project partner.",
    parts: [
      "Join a project and work on it with your own hands.",
      "Build a small team and finish a project with your prayer partners.",
      "Pray for other people’s projects and support them too.",
    ],
  },
  {
    title: "Lead, and train others",
    line: "Judah’s name for this level is power partner.",
    parts: [
      "Form teams, and look after projects and prayer groups.",
      "Lead projects and missions, and teach others The Path.",
      "Serve as a full leader who raises up more leaders.",
    ],
  },
];

const H2 = "font-display text-4xl font-bold leading-[1.05] sm:text-5xl";

export default function MinistryPage() {
  return (
    <main>
      <PageView page="ministry" />

      <section className="on-dark bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-x-14 gap-y-8 px-5 pb-12 pt-8 sm:px-8 md:grid-cols-[1fr_1.15fr] md:py-16">
          <div>
            <StepMark n={4} />
            <h1 className="font-display text-5xl font-bold leading-none sm:text-7xl">
              Start a ministry of your own.
            </h1>
            <p className="mt-5 max-w-xl text-xl leading-snug">
              You don&rsquo;t begin with a building. You begin by praying with a few people, then you
              do one project together.
            </p>
            <Link href="/contact" className="btn btn-light mt-7">
              Talk to Judah
            </Link>
          </div>
          <figure>
            <Image
              src="/images/village-well-rope.jpg"
              alt="Hands lower a rope into a wide, round village well while others stand close by."
              width={904}
              height={508}
              priority
              sizes="(min-width: 768px) 600px, 100vw"
              className="aspect-video w-full rounded-md object-cover"
            />
            <figcaption className="mt-2 text-base">
              Checking a village well, November 2022. Photo by Chaithanya, from Judah&rsquo;s blog.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_1.35fr] md:gap-14">
        <div>
          <h2 className={H2}>How it grows</h2>
          <p className="mt-4 max-w-md">
            Judah teaches it in three levels. Each one gets you ready for the next.
          </p>
        </div>
        <ol className="trail">
          {LEVELS.map((l, i) => (
            <li key={l.title}>
              <span aria-hidden className="trail-mark font-display">
                {i + 1}
              </span>
              <h3 className="font-display text-3xl font-semibold leading-tight">{l.title}</h3>
              <p className="mt-1">{l.line}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-clay">
                {l.parts.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-dusk">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <h2 className={H2}>People already doing it</h2>
          <p className="mt-4 max-w-2xl text-xl leading-snug">
            Three of Judah&rsquo;s friends, and the work they do where they are.
          </p>
          <div className="mt-8 grid gap-x-14 gap-y-10 border-t-4 border-navy pt-8 md:grid-cols-[1.35fr_1fr]">
            <div>
              <h3 className="font-display text-4xl font-bold leading-none">Rin, Cambodia</h3>
              <p className="mt-4 text-xl leading-snug">
                After a fire burned down many of the homes in one struggling village, Rin moved the
                ministry right into the middle of it.
              </p>
              <p className="mt-4">
                Today it offers schooling, music, meals, housing, and Bible and discipleship classes
                to the families who live there.
              </p>
              <a
                href="https://www.mercyvillagecambodia.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="link mt-2 inline-flex min-h-11 items-center"
              >
                Read Rin&rsquo;s own story
              </a>
            </div>
            <div className="space-y-8 border-navy/30 md:border-l md:pl-12">
              <div>
                <h3 className="font-display text-3xl font-bold leading-none">Chaitanya, India</h3>
                <p className="mt-3">
                  Works with village leaders across nearly 400 villages, and wants every child in the
                  villages outside Hyderabad to go to school.
                </p>
              </div>
              <div>
                <h3 className="font-display text-3xl font-bold leading-none">Enoch, Thailand</h3>
                <p className="mt-3">
                  Works with ministers in training from Myanmar to run a Bible school for refugees and
                  communities facing poverty and persecution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_1.35fr] md:gap-14">
        <h2 className={H2}>What Change A Destiny does beside them</h2>
        <div>
          <ul className="list-disc space-y-3 pl-5 text-xl leading-snug marker:text-clay">
            <li>Raises money with local leaders for wells, gardens, fish ponds and schools.</li>
            <li>Helps hire teachers and create jobs.</li>
            <li>Offers counseling and discipleship.</li>
            <li>Brings Faithcation groups to visit and serve.</li>
          </ul>
          <p className="mt-6">
            That&rsquo;s what it does with ministers it already knows. It isn&rsquo;t a promise of money,
            a salary or a set package for a new ministry. Ask Judah what help could fit yours.
          </p>
        </div>
      </section>

      <section id="talk" className="bg-sky">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_1.35fr] md:gap-14">
          <div>
            <h2 className={H2}>Talk to Judah.</h2>
            <p className="mt-4 max-w-md">
              Judah founded Change A Destiny and has served for more than 50 years as a minister and
              missionary.
            </p>
          </div>
          <div>
            <h3 className="font-display text-3xl font-semibold leading-tight">
              Three things to put in your message
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-clay">
              <li>Who you feel called to serve, and where.</li>
              <li>What you have already tried, even if it was small.</li>
              <li>The one thing you need most right now.</li>
            </ul>
            <Link href="/contact" className="btn btn-main mt-7">
              Talk to Judah
            </Link>
            <p className="mt-4">
              Not there yet?{" "}
              <Link href="/course" className="link inline-flex min-h-11 items-center">
                Start with the course
              </Link>
            </p>
          </div>
        </div>
      </section>

      <PathSteps here="/ministry" />
    </main>
  );
}
