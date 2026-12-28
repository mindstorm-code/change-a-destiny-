/**
 * Hostnames where this site is really live.
 *
 * Everywhere else (a laptop, a preview link) forms and visit counts must not
 * reach the real contact list, so every sender in `lib/` checks this first.
 */
const LIVE_DOMAIN = ".changeadestiny.org";
const LIVE_VERCEL_HOST = "change-a-destiny.vercel.app";

export function isLiveSite(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return host.endsWith(LIVE_DOMAIN) || host === LIVE_VERCEL_HOST;
}

export const PREVIEW_NOTICE = "This is a preview, so nothing was sent.";
