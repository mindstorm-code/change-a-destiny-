"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

export function PageView({ page }: { page: "home" | "course" | "faithcations" | "ministry" }) {
  useEffect(() => track(page), [page]);
  return null;
}
