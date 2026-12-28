import { isLiveSite } from "@/lib/site";

/**
 * Counts visits and steps in the same place the leads go.
 *
 * The counter reads a page address and a referrer, so each step is sent as a
 * page under `/f/the-path/`. No cookie is set and no name or email is ever
 * included. Nothing is sent from previews, or for visitors whose browser asks
 * not to be tracked.
 */
export type Step =
  | "home"
  | "course"
  | "faithcations"
  | "ministry"
  | "book-click"
  | "step-one-done"
  | "quiz-start"
  | "quiz-done"
  | "seat-request"
  | "guide-request"
  | "guide-download"
  | "faithcation-click"
  | "water-click"
  | "art-click";

/** Pages people can arrive on. Only these keep the visitor's source. */
const PAGES: Step[] = ["home", "course", "faithcations", "ministry"];

const COLLECT_URL = "https://cad.vosapp.dev/api/analytics/collect";
const PAGE_BASE = "https://path.changeadestiny.org/f/the-path/";
/** Marks a later step as an internal move, not a new arrival. */
const INTERNAL_REF = "https://cad.vosapp.dev";

type PrivacyNavigator = Navigator & { globalPrivacyControl?: boolean };

export function track(step: Step): void {
  if (!isLiveSite()) return;
  const nav = navigator as PrivacyNavigator;
  if (nav.globalPrivacyControl || nav.doNotTrack === "1") return;

  const url = new URL(step, PAGE_BASE);
  let ref = INTERNAL_REF;

  if (PAGES.includes(step)) {
    new URLSearchParams(window.location.search).forEach((value, key) => {
      if (key.startsWith("utm_")) url.searchParams.set(key, value);
    });
    const from = document.referrer ? new URL(document.referrer) : null;
    if (!from) ref = "";
    else if (from.hostname !== window.location.hostname) ref = from.origin;
  }

  void fetch(COLLECT_URL, {
    method: "POST",
    mode: "no-cors",
    credentials: "omit",
    keepalive: true,
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ t: "view", url: url.toString(), ref }),
  }).catch(() => {
    // Counting must never get in a visitor's way.
  });
}
