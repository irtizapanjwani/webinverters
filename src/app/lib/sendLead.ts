import { readTracking } from "./tracking";

/** Sends a website form to /api/contact, which emails info@webinventers.com.
 *  Ad campaign parameters (UTM, gclid…) saved by the landing page are added,
 *  so the email shows which ad a lead came from. */
export async function sendLead(data: Record<string, string | number | undefined>) {
  try {
    const res = await fetch("/api/contact/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, ...readTracking() }),
    });
    const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (res.ok && json.ok) return { ok: true as const };
    return { ok: false as const, error: json.error || "Something went wrong. Please try again." };
  } catch {
    return { ok: false as const, error: "Network error. Please check your connection and try again." };
  }
}
