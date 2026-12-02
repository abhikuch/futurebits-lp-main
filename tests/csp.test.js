import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { buildContentSecurityPolicy, CONTENT_SECURITY_POLICY } from "../src/lib/csp.js";

describe("content security policy", () => {
  it("locks down frames, objects, and form targets", () => {
    assert.match(CONTENT_SECURITY_POLICY, /frame-ancestors 'self'/);
    assert.match(CONTENT_SECURITY_POLICY, /object-src 'none'/);
    assert.match(CONTENT_SECURITY_POLICY, /form-action 'self'/);
    assert.match(CONTENT_SECURITY_POLICY, /frame-src 'none'/);
  });

  it("allows first-party plus consented Google Analytics hosts", () => {
    assert.match(CONTENT_SECURITY_POLICY, /script-src 'self' 'unsafe-inline' https:\/\/www\.googletagmanager\.com/);
    assert.match(CONTENT_SECURITY_POLICY, /connect-src 'self'.*www\.google-analytics\.com/);
  });

  it("keeps eval out of production but allows it for next dev", () => {
    assert.doesNotMatch(CONTENT_SECURITY_POLICY, /unsafe-eval/);
    assert.match(CONTENT_SECURITY_POLICY, /upgrade-insecure-requests/);
    const dev = buildContentSecurityPolicy({ dev: true });
    assert.match(dev, /script-src 'self' 'unsafe-inline' 'unsafe-eval'/);
    assert.doesNotMatch(dev, /upgrade-insecure-requests/);
  });
});
