"use client";

import { useRef, useState } from "react";
import { EmailForm } from "@/components/EmailForm";
import { track } from "@/lib/track";

/**
 * The first practice from the book, small enough to do on the page.
 *
 * The names live in this component and nowhere else. They are never stored or
 * sent, and the page tells the visitor so.
 */
const PRACTICES = [
  { day: "Today", write: (n: string) => `Pray for ${n} by name. One minute is enough.` },
  {
    day: "Midweek",
    write: (n: string) => `Ask ${n} one real question about their life. Then listen.`,
  },
  {
    day: "By the weekend",
    write: (n: string) => `Do one useful thing for ${n} that nobody asked you to do.`,
  },
];

const LABELS = ["Someone you live with or love", "Someone you see most weeks", "Someone you’ve lost touch with"];

export function StepOne() {
  const [names, setNames] = useState(["", "", ""]);
  const [error, setError] = useState(false);
  const [week, setWeek] = useState<string[] | null>(null);
  const [copied, setCopied] = useState<"no" | "yes" | "failed">("no");
  const firstField = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLHeadingElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const typed = names.map((n) => n.trim()).filter(Boolean);
    if (typed.length === 0) {
      setError(true);
      firstField.current?.focus();
      return;
    }
    setError(false);
    setCopied("no");
    // With one or two names, the week goes round them again.
    setWeek(PRACTICES.map((p, i) => p.write(typed[i % typed.length])));
    track("step-one-done");
    requestAnimationFrame(() => result.current?.focus());
  }

  async function copyWeek() {
    if (!week) return;
    try {
      await navigator.clipboard.writeText(
        week.map((line, i) => `${PRACTICES[i].day}: ${line}`).join("\n"),
      );
      setCopied("yes");
    } catch {
      setCopied("failed");
    }
  }

  if (week) {
    return (
      <div>
        <h3 ref={result} tabIndex={-1} className="font-display text-3xl font-semibold outline-none">
          Your week
        </h3>
        <ol className="mt-4 divide-y divide-white/25 border-y border-white/25">
          {week.map((line, i) => (
            <li key={PRACTICES[i].day} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
              <span className="font-semibold text-leaf">{PRACTICES[i].day}</span>
              <span className="break-words text-xl leading-snug">{line}</span>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <button type="button" onClick={copyWeek} className="btn btn-light">
            {copied === "yes" ? "Copied" : "Copy my week"}
          </button>
          <button
            type="button"
            onClick={() => setWeek(null)}
            className="min-h-11 font-semibold underline underline-offset-4"
          >
            Change the names
          </button>
        </div>
        <p role="status" className="mt-2">
          {copied === "failed" && "Your browser blocked copying. Take a screenshot instead."}
        </p>
        <div className="mt-8 border-t border-white/25 pt-7">
          <p className="mb-4 text-xl font-semibold leading-snug">
            The free guide keeps going from here, with room to write.
          </p>
          <EmailForm kind="guide" dark />
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {LABELS.map((label, i) => (
        <div key={label} className="mb-4">
          <label htmlFor={`name-${i}`} className="block font-semibold">
            {label}
          </label>
          <input
            ref={i === 0 ? firstField : undefined}
            id={`name-${i}`}
            type="text"
            maxLength={40}
            autoComplete="off"
            value={names[i]}
            onChange={(e) => setNames(names.map((n, j) => (j === i ? e.target.value : n)))}
            aria-invalid={error && i === 0}
            aria-describedby={error && i === 0 ? "name-error" : undefined}
            className="mt-1.5 min-h-13 w-full rounded-md border-2 bg-white px-4 text-navy"
          />
          {error && i === 0 && (
            <p id="name-error" role="alert" className="mt-2 font-semibold text-leaf">
              Type at least one first name.
            </p>
          )}
        </div>
      ))}
      <button type="submit" className="btn btn-light mt-2 w-full sm:w-auto">
        Show me my week
      </button>
      <p className="mt-4 text-base">The names stay on this page. We never see or save them.</p>
    </form>
  );
}
