"use client";

import type { ReactNode } from "react";
import { track, type Step } from "@/lib/track";

/** An outside link that counts its click before the visitor leaves. */
export function TrackedLink({
  href,
  step,
  className,
  children,
}: {
  href: string;
  step: Step;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track(step)}
    >
      {children}
    </a>
  );
}
