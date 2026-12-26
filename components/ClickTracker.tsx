"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { privacyOptOut, sendEvent, visitId, visitorId } from "@/lib/track";

const AFFILIATE_HOST =
  /(?:^|\.)(?:amazon\.[a-z.]+|amzn\.to|iherb\.com)$/i;
const AFFILIATE_PARAM =
  /^(?:tag|rcode|aff|affiliate|aff_id|irclickid|clickid|ref_?id)$/i;

type EventType = "outbound_click" | "affiliate_click" | "internal_click";

function isAffiliateLink(anchor: HTMLAnchorElement, url: URL): boolean {
  const rel = (anchor.getAttribute("rel") || "").toLowerCase();
  if (rel.split(/\s+/).includes("sponsored")) return true;
  if (anchor.hasAttribute("data-affiliate")) return true;
  if (AFFILIATE_HOST.test(url.hostname)) return true;
  for (const key of url.searchParams.keys()) {
    if (AFFILIATE_PARAM.test(key)) return true;
  }
  return false;
}

function trackClick(event: MouseEvent): void {
  if (privacyOptOut()) return;
  if (event.defaultPrevented) return;
  if (event.button !== 0 && event.type === "click") return;

  const target = event.target;
  if (!(target instanceof Element)) return;
  const anchor = target.closest("a");
  if (!(anchor instanceof HTMLAnchorElement) || !anchor.href) return;

  let url: URL;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch {
    return;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  const sameHost = url.hostname === window.location.hostname;
  let eventType: EventType | null = null;
  if (!sameHost) {
    eventType = isAffiliateLink(anchor, url)
      ? "affiliate_click"
      : "outbound_click";
  } else if (anchor.closest("[data-track-click]")) {
    eventType = "internal_click";
  }
  if (!eventType) return;

  const label =
    anchor.getAttribute("data-track-click") ||
    anchor.getAttribute("aria-label") ||
    (anchor.textContent || "").trim().slice(0, 120) ||
    null;

  sendEvent({
    event_type: eventType,
    path: window.location.pathname,
    target_url: url.toString(),
    target_host: url.hostname,
    label,
    visitor_id: visitorId(),
    visit_id: visitId(),
  });
}

export function ClickTracker() {
  const pathname = usePathname();
  const lastPath = useRef(pathname);

  // The server records each full page load. Following a link inside the site
  // loads no new document, so report those pages from here.
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (privacyOptOut()) return;
    sendEvent({
      event_type: "page_view",
      path: pathname,
      visitor_id: visitorId(),
    });
  }, [pathname]);

  useEffect(() => {
    if (privacyOptOut()) return;
    const onClick = (event: MouseEvent) => trackClick(event);
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}
