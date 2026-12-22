import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  isHostingNetwork,
  isScannerUserAgent,
  looksAutomatedVisit,
} from "./hosting.ts";

describe("hosting network detection", () => {
  it("flags known cloud and datacenter networks", () => {
    assert.equal(isHostingNetwork("DigitalOcean, LLC", 14061), true);
    assert.equal(isHostingNetwork("Hetzner Online GmbH", 24940), true);
    assert.equal(isHostingNetwork("Tencent Cloud Computing (Beijing) Co., Ltd", 45090), true);
    assert.equal(isHostingNetwork("6 COLLYER QUAY", 132203), true);
    assert.equal(isHostingNetwork("EGIHosting", 18779), true);
    assert.equal(isHostingNetwork("GTT - EMEA Ltd.", 18779), true);
    assert.equal(isHostingNetwork(null, 9009), true);
  });

  it("leaves consumer ISPs and unfamiliar home networks as people", () => {
    assert.equal(
      isHostingNetwork("Comcast Cable Communications, LLC", 7922),
      false,
    );
    assert.equal(
      isHostingNetwork("TODAY Communication Co., Ltd", 22773),
      false,
    );
    assert.equal(isHostingNetwork("Viettel Group", 7552), false);
    assert.equal(isHostingNetwork("Toroptsev Igor", 51995), false);
    assert.equal(
      isHostingNetwork("National Wimax/IMS environment", 139879),
      false,
    );
    assert.equal(isHostingNetwork("SpaceX Services, Inc.", 13335), false);
    assert.equal(
      isHostingNetwork("VPN Consumer Berlin, Germany", 212238),
      false,
    );
  });

  it("detects scanner user agents", () => {
    assert.equal(
      isScannerUserAgent(
        "visionheight.com/scan Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/126.0.0.0 Safari/537.36",
      ),
      true,
    );
    assert.equal(
      looksAutomatedVisit({
        userAgent:
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        asOrganization: "Comcast Cable Communications, LLC",
        asn: 7922,
      }),
      false,
    );
  });
});
