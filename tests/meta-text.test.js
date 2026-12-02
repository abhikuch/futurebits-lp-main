import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { fitDescription, fitTitle } from "../src/lib/meta-text.js";

describe("meta text fitting", () => {
  it("keeps short text as is", () => {
    assert.equal(fitTitle("Short | Futurebits"), "Short | Futurebits");
    assert.equal(fitDescription("One sentence."), "One sentence.");
  });

  it("drops the brand suffix before cutting a title", () => {
    const title = "Workflow automation software for operations teams | Futurebits";
    assert.equal(fitTitle(title), "Workflow automation software for operations teams");
  });

  it("cuts descriptions on sentence or word boundaries", () => {
    const text = "First sentence explains the service in a useful amount of detail for buyers today. Second sentence adds more context that pushes it well past the limit for snippets. Third.";
    const out = fitDescription(text);
    assert.ok(out.length <= 160);
    assert.ok(out.endsWith(".") || out.endsWith("…"));
    const words = fitDescription("word ".repeat(80));
    assert.ok(words.length <= 160 && words.endsWith("…"));
  });
});
