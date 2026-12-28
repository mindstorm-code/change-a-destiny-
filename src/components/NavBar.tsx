"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "/#book", label: "The book" },
  { href: "/course", label: "The course" },
  { href: "/faithcations", label: "Faithcations" },
  { href: "/ministry", label: "Ministry" },
  { href: "/#more", label: "Water and store" },
  { href: "/contact", label: "Contact" },
];

export function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2.5 sm:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex min-h-11 items-center whitespace-nowrap font-display text-3xl font-bold uppercase leading-none"
        >
          The Path
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 whitespace-nowrap lg:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="flex min-h-11 items-center underline-offset-4 hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/#guide"
            onClick={() => setOpen(false)}
            className="btn btn-main whitespace-nowrap !min-h-11 !px-4 !py-2"
          >
            Free guide
          </Link>
          <button
            type="button"
            className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="phone-menu"
          >
            {open ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="phone-menu" aria-label="Main" className="border-t border-hairline px-5 pb-3 lg:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-13 items-center border-b border-hairline text-xl last:border-0"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
