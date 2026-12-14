"use client";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export type MakidoTrackEvent = "Lead" | "Contact" | "ViewContent" | "ShowreelPlay";

export function trackEvent(
  event: MakidoTrackEvent,
  params?: Record<string, string | number>
) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.fbq === "function") {
      if (event === "ShowreelPlay") {
        window.fbq("trackCustom", "ShowreelPlay", params || {});
      } else {
        window.fbq("track", event, params || {});
      }
    }
    if (typeof window.clarity === "function") {
      window.clarity("event", event);
    }
  } catch {
    // never break UX if analytics is blocked
  }
}
