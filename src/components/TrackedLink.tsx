"use client";

import type { ReactNode } from "react";
import { track, type Step } from "@/lib/track";

/** An outside link, or a phone link, that counts its click before the visitor leaves. */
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
  const newTab = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a
      href={href}
      {...newTab}
      className={className}
      onClick={() => track(step)}
    >
      {children}
    </a>
  );
}
