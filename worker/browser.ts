/**
 * Conservative impossible-browser detection.
 *
 * Chrome 157 is a real release (stable in late 2026), so a version is treated
 * as fake only when it is far beyond anything that channel could have shipped
 * by the visit date. Old versions stay allowed: people keep outdated browsers.
 */

const CHROME_131_AT = Date.UTC(2024, 11, 1);
const FIREFOX_133_AT = Date.UTC(2024, 11, 1);
const SAFARI_18_AT = Date.UTC(2024, 8, 16);

function yearsSince(epochMs: number, at: Date): number {
  return Math.max(0, (at.getTime() - epochMs) / (365.25 * 24 * 60 * 60 * 1000));
}

export function plausibleChromeMajor(at = new Date()): number {
  // Chrome ships about 13 majors a year. Headroom covers Dev, Canary, and
  // delayed rollouts without treating a current browser as impossible.
  return Math.ceil(131 + yearsSince(CHROME_131_AT, at) * 14 + 24);
}

export function plausibleFirefoxMajor(at = new Date()): number {
  return Math.ceil(133 + yearsSince(FIREFOX_133_AT, at) * 14 + 24);
}

export function plausibleSafariMajor(at = new Date()): number {
  return Math.ceil(18 + yearsSince(SAFARI_18_AT, at) * 1.2 + 8);
}

function majorFrom(ua: string, pattern: RegExp): number | null {
  const match = ua.match(pattern);
  if (!match) return null;
  const major = Number(match[1]);
  return Number.isInteger(major) ? major : null;
}

export function hasImpossibleBrowserVersion(
  userAgent?: string | null,
  at = new Date(),
): boolean {
  const ua = userAgent?.trim() || "";
  if (!ua) return false;

  const chrome = majorFrom(ua, /\b(?:Chrome|CriOS|Chromium)\/(\d+)/i);
  if (chrome !== null && (chrome < 1 || chrome > plausibleChromeMajor(at))) {
    return true;
  }

  const edge = majorFrom(ua, /\bEdg(?:e|A|iOS)?\/(\d+)/i);
  if (edge !== null && (edge < 1 || edge > plausibleChromeMajor(at))) {
    return true;
  }

  const firefox = majorFrom(ua, /\b(?:Firefox|FxiOS)\/(\d+)/i);
  if (firefox !== null && (firefox < 1 || firefox > plausibleFirefoxMajor(at))) {
    return true;
  }

  const isSafari =
    /\bSafari\//i.test(ua) &&
    !/\b(?:Chrome|CriOS|Chromium|Edg(?:e|A|iOS)?|OPR|Firefox|FxiOS)\//i.test(ua);
  if (isSafari) {
    const safari = majorFrom(ua, /\bVersion\/(\d+)/i);
    if (safari !== null && (safari < 1 || safari > plausibleSafariMajor(at))) {
      return true;
    }
  }

  return false;
}
