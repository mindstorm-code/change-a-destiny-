import Link from "next/link";
import { SMS_OPTIN_URL } from "@/lib/leads";
import { STORE_URL, WATER_URL } from "@/lib/links";

const LINKS = [
  { href: "/#guide", label: "The free guide" },
  { href: "/#book", label: "The book" },
  { href: "/course", label: "The course" },
  { href: "/faithcations", label: "Faithcations" },
  { href: "/ministry", label: "Start a ministry" },
  { href: WATER_URL, label: "Water mission" },
  { href: STORE_URL, label: "Store" },
  { href: "/contact", label: "Contact" },
  { href: SMS_OPTIN_URL, label: "Email and text updates" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms and Conditions" },
];

export function Footer() {
  return (
    <footer className="on-dark bg-moss-deep text-white">
      <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-8">
        <div className="flex flex-col gap-5 border-b border-white/30 pb-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight">Get updates by email or text</h2>
            <p className="mt-1">
              Choose email, texts or both. Each has its own box, and you can stop either one any
              time.
            </p>
          </div>
          <Link href={SMS_OPTIN_URL} className="btn btn-light shrink-0">
            Sign up for updates
          </Link>
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="font-display text-3xl font-bold uppercase leading-none">The Path</p>
          <p className="mt-3 max-w-xs">
            By Judah Becker, founder of{" "}
            <a href="https://changeadestiny.org" className="underline underline-offset-4">
              Change A Destiny
            </a>
            .
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
              className="flex min-h-11 items-center underline-offset-4 hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
