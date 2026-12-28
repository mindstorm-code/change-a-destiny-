"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { TrackedLink } from "@/components/TrackedLink";
import { BOOK_URL } from "@/components/ui";
import { track } from "@/lib/track";

type Category = "purpose" | "path" | "passion";

const QUESTIONS: { prompt: string; options: { label: string; value: Category }[] }[] = [
  {
    prompt: "When you imagine being fully at peace, what’s missing right now?",
    options: [
      { label: "A clear sense of who I actually am beneath the roles I play", value: "purpose" },
      { label: "A daily practice that actually changes how I react, not just how I feel", value: "path" },
      { label: "A way to act on what I already believe matters", value: "passion" },
    ],
  },
  {
    prompt: "What’s kept you from a spiritual community lately?",
    options: [
      { label: "It felt like performance, not honesty about identity", value: "purpose" },
      { label: "It offered comfort, not real tools for the hard days", value: "path" },
      { label: "It talked about justice more than it practiced it", value: "passion" },
    ],
  },
  {
    prompt: "If one thing changed in the next 90 days, what would matter most?",
    options: [
      { label: "Feeling rooted in who I was made to be", value: "purpose" },
      { label: "Breaking a pattern that keeps costing me", value: "path" },
      { label: "Doing something that actually helps someone else", value: "passion" },
    ],
  },
];

const RESULTS: Record<Category, { title: string; body: string; next: "book" | "course" }> = {
  purpose: {
    title: "Start with who you are.",
    body: "Your answers lean toward identity more than habits. The first part of the free guide begins there, with your name.",
    next: "book",
  },
  path: {
    title: "Start with a daily practice.",
    body: "You know what needs to change and want a way to do it. The last part of the free guide gives you seven days of it. Part three of the course goes further.",
    next: "course",
  },
  passion: {
    title: "Start with the people around you.",
    body: "Your answers point outward. The middle part of the free guide helps you choose five people to pray for and serve.",
    next: "course",
  },
};

export function PathAssessment() {
  const [answers, setAnswers] = useState<Category[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);

  function choose(value: Category) {
    if (answers.length === 0) track("quiz-start");
    if (answers.length === QUESTIONS.length - 1) track("quiz-done");
    setAnswers([...answers, value]);
    requestAnimationFrame(() => heading.current?.focus());
  }

  if (answers.length >= QUESTIONS.length) {
    const tally: Record<Category, number> = { purpose: 0, path: 0, passion: 0 };
    answers.forEach((a) => (tally[a] += 1));
    const winner = (Object.keys(tally) as Category[]).sort((a, b) => tally[b] - tally[a])[0];
    const result = RESULTS[winner];

    return (
      <div>
        <h3 ref={heading} tabIndex={-1} className="font-display text-3xl font-semibold leading-tight outline-none">
          {result.title}
        </h3>
        <p className="mt-3 max-w-xl">{result.body}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#guide" className="btn btn-main">
            Get the free guide
          </a>
          {result.next === "book" ? (
            <TrackedLink href={BOOK_URL} step="book-click" className="link inline-flex min-h-11 items-center">
              Get the book
            </TrackedLink>
          ) : (
            <Link href="/course" className="link inline-flex min-h-11 items-center">
              See the course
            </Link>
          )}
          <button type="button" onClick={() => setAnswers([])} className="link min-h-11">
            Answer again
          </button>
        </div>
      </div>
    );
  }

  const q = QUESTIONS[answers.length];

  return (
    <div>
      <p>
        Question {answers.length + 1} of {QUESTIONS.length}
      </p>
      <h3 ref={heading} tabIndex={-1} className="mt-1 font-display text-3xl font-semibold leading-tight outline-none">
        {q.prompt}
      </h3>
      <div className="mt-5 grid gap-3">
        {q.options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => choose(opt.value)}
            className="min-h-14 w-full rounded-md border-2 border-navy/60 bg-white px-5 py-3 text-left leading-snug hover:border-moss hover:bg-dusk"
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
