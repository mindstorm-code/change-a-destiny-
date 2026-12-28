"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

export function PageView({ page }: { page: "home" | "course" }) {
  useEffect(() => track(page), [page]);
  return null;
}
