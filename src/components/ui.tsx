import type { ReactNode } from "react";

export const BOOK_URL = "https://www.amazon.com/dp/B0HCFBDL13";

/** Small label above the title on the contact, text-update and legal pages. */
export function Kicker({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-base font-semibold text-gold-bright">{children}</p>;
}
