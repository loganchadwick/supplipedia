const VISITOR_KEY = "supplipedia.visitor_id";
const VISIT_KEY = "supplipedia.visit_id";

export function privacyOptOut(): boolean {
  if (typeof navigator === "undefined") return true;
  if (navigator.doNotTrack === "1") return true;
  const gpc = (
    navigator as Navigator & { globalPrivacyControl?: boolean }
  ).globalPrivacyControl;
  return gpc === true;
}

function randomId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function readId(storage: Storage, key: string): string {
  try {
    const existing = storage.getItem(key);
    if (existing) return existing;
    const created = randomId();
    storage.setItem(key, created);
    return created;
  } catch {
    return randomId();
  }
}

export const visitorId = () => readId(sessionStorage, VISITOR_KEY);
export const visitId = () => readId(sessionStorage, VISIT_KEY);

/** Sends one event to the site's own Worker (worker/event.ts). */
export function sendEvent(payload: Record<string, string | null>): void {
  const body = JSON.stringify(payload);
  const blob = new Blob([body], { type: "application/json" });
  if (typeof navigator.sendBeacon === "function") {
    const queued = navigator.sendBeacon("/api/event", blob);
    if (queued) return;
  }
  void fetch("/api/event", {
    method: "POST",
    body,
    headers: { "Content-Type": "application/json" },
    keepalive: true,
    credentials: "same-origin",
  }).catch(() => {});
}
