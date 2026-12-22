import { hasImpossibleBrowserVersion } from "./browser.ts";

/**
 * Conservative hosting / cloud / datacenter detection.
 *
 * Ordinary home and mobile ISPs stay people even when the network name is
 * unfamiliar. A known consumer ASN always wins over a hosting-looking label.
 */

const CONSUMER_ISP_ASNS = new Set<number>([
  701, 702, 703, // Verizon
  1221, // Telstra
  3320, // Deutsche Telekom
  5089, // Virgin Media
  5607, // Sky UK
  6697, // Beltelecom
  6830, // Liberty Global
  7552, // Viettel
  7922, // Comcast
  8121, 20057, // AT&T
  8193, // Uzbektelekom
  9808, // China Mobile
  12322, // Free
  13335, // Cloudflare WARP / iCloud Private Relay
  139879, // Galaxy Broadband / Wateen
  14593, // Starlink
  20115, // Charter
  210906, // Bite
  21928, // T-Mobile
  22773, // Cox
  268976, // P16 / Weclix
  3215, // Orange
  45899, // VNPT
  4766, // Korea Telecom
  51995, // TernNET
  5650, // Frontier
  6167, // Verizon Business
]);

const HOSTING_ASNS = new Set<number>([
  14061, // DigitalOcean
  14618, 16509, 8987, 7224, 39111, // Amazon AWS
  396982, // Google Cloud
  8075, 8068, // Microsoft Azure
  24940, // Hetzner
  16276, // OVH
  63949, // Linode
  20473, // Vultr
  51167, // Contabo
  12876, // Scaleway
  60781, 28753, 393886, // Leaseweb
  132203, 45090, // Tencent Cloud
  45102, 37963, // Alibaba Cloud
  18779, // EGIHosting
  47007, // code200
  9009, // M247
  7979, // Servers.com
  198610, // Beget
  48090, // TECHOFF / DMZHOST
  209413, // DEDIK
  200373, // 3xK Tech
  42708, // Glesys
  213388, // IIC Rail hosting
  30860, // Virtual Systems
  403005, // Blatant Technologies
  10031, // WebSatMedia cloud
  396099, // Subnet Digital
  207990, 203020, // HostRoyale
  25697, // UpCloud
  213541, 209372, // WS Telecom / Singularity proxy space
]);

const HOSTING_ORG =
  /\b(?:digitalocean|hetzner|linode|vultr|ovh|contabo|leaseweb|choopa|scaleway|m247|egihosting|code200|tencent cloud|google cloud|amazon(?:\.com| technologies| data services)?|aws|aceville|collyer quay|palo alto networks|servers\.com|beget|techoff srv|dedik services|3xk tech|glesys|granslosa system|virtual systems|blatant technologies|subnet digital|element ip management|iic rail|ace data centers?|data ?centers?|datacenter|hosting|hostroyale|upcloud|cloud servers|wookra|singularity telecom|ws telecom)\b/i;

const SCANNER_UA = /(?:^|[\s;])(?:[\w.-]+\/)?scan\b/i;

export function isConsumerIsp(asn?: number | null): boolean {
  return typeof asn === "number" && CONSUMER_ISP_ASNS.has(asn);
}

export function isHostingNetwork(
  asOrganization?: string | null,
  asn?: number | null,
): boolean {
  if (isConsumerIsp(asn)) return false;
  if (typeof asn === "number" && HOSTING_ASNS.has(asn)) return true;
  const org = asOrganization?.trim() || "";
  if (!org) return false;
  if (/^cloud service$/i.test(org)) return true;
  return HOSTING_ORG.test(org);
}

export function isScannerUserAgent(userAgent?: string | null): boolean {
  return Boolean(userAgent && SCANNER_UA.test(userAgent));
}

export function looksAutomatedVisit(input: {
  userAgent?: string | null;
  asOrganization?: string | null;
  asn?: number | null;
  at?: Date;
}): boolean {
  return (
    isScannerUserAgent(input.userAgent) ||
    isHostingNetwork(input.asOrganization, input.asn) ||
    hasImpossibleBrowserVersion(input.userAgent, input.at)
  );
}
