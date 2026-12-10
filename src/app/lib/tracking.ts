/** Ad tracking for lead forms.
 *
 *  When a visitor lands from an ad (e.g. /lp/website-design/?utm_source=google
 *  &gclid=...), the campaign parameters are saved for the browser tab, so any
 *  form they submit afterwards — on the landing page or elsewhere on the site —
 *  tells Web Inventers which ad the lead came from. */
const KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
  "msclkid",
] as const;

const STORE = "wi-ad-tracking";

/** Saves campaign parameters from the current URL (first landing wins). */
export function captureTracking() {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const k of KEYS) {
      const v = params.get(k);
      if (v) found[k] = v.slice(0, 200);
    }
    if (Object.keys(found).length === 0) return;
    found.landing_page = window.location.pathname;
    found.referrer = document.referrer.slice(0, 300);
    sessionStorage.setItem(STORE, JSON.stringify(found));
  } catch {
    /* storage unavailable — tracking is best-effort */
  }
}

/** The saved campaign parameters, or {} for visitors who didn't come from an ad. */
export function readTracking(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(sessionStorage.getItem(STORE) || "{}");
  } catch {
    return {};
  }
}
