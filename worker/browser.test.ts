import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  hasImpossibleBrowserVersion,
  plausibleChromeMajor,
} from "./browser.ts";

const DEC_2026 = new Date("2026-12-22T12:00:00Z");

describe("impossible browser versions", () => {
  it("allows Chrome 157 in December 2026", () => {
    assert.equal(plausibleChromeMajor(DEC_2026) > 157, true);
    assert.equal(
      hasImpossibleBrowserVersion(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36",
        DEC_2026,
      ),
      false,
    );
  });

  it("allows current Chrome, Edge, Firefox, and Safari versions", () => {
    assert.equal(
      hasImpossibleBrowserVersion(
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36",
        DEC_2026,
      ),
      false,
    );
    assert.equal(
      hasImpossibleBrowserVersion(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 Edg/159.0.0.0",
        DEC_2026,
      ),
      false,
    );
    assert.equal(
      hasImpossibleBrowserVersion(
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:135.0) Gecko/20100101 Firefox/135.0",
        DEC_2026,
      ),
      false,
    );
    assert.equal(
      hasImpossibleBrowserVersion(
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Safari/605.1.15",
        DEC_2026,
      ),
      false,
    );
  });

  it("flags versions that cannot exist yet", () => {
    assert.equal(
      hasImpossibleBrowserVersion(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/999.0.0.0 Safari/537.36",
        DEC_2026,
      ),
      true,
    );
    assert.equal(
      hasImpossibleBrowserVersion(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:999.0) Gecko/20100101 Firefox/999.0",
        DEC_2026,
      ),
      true,
    );
  });
});
