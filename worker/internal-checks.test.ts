import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isInternalCheckHit } from "./internal-checks.ts";

describe("internal setup checks", () => {
  it("matches the three stored Starlink verification visitor IDs", () => {
    assert.equal(
      isInternalCheckHit({
        visitorId: "49631bef-d134-4ba9-958d-5fe5439839d2",
      }),
      true,
    );
    assert.equal(
      isInternalCheckHit({
        visitorId: "d8aeac9b-048c-4fb9-808e-1bf6a8e42c9e",
      }),
      true,
    );
    assert.equal(
      isInternalCheckHit({
        visitorId: "e3fde477-dece-40fa-8651-24fb22b703fc",
      }),
      true,
    );
  });

  it("matches the same checks by network, time, and path if the visitor ID is missing", () => {
    assert.equal(
      isInternalCheckHit({
        createdAt: "2026-12-22 13:48:02",
        path: "/",
        userAgent:
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        asOrganization: "SpaceX Services, Inc.",
        city: "San Francisco",
      }),
      true,
    );
  });

  it("does not treat a later Starlink customer as an internal test", () => {
    assert.equal(
      isInternalCheckHit({
        createdAt: "2026-12-22 16:10:00",
        path: "/",
        visitorId: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
        userAgent:
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        asOrganization: "SpaceX Services, Inc.",
        city: "San Francisco",
      }),
      false,
    );
  });
});
