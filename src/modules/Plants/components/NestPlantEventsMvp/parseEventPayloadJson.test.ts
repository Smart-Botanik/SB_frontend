import { describe, expect, it } from "vitest";

import { parseEventPayloadJson } from "./parseEventPayloadJson";

describe("parseEventPayloadJson", () => {
  it("parses object JSON", () => {
    const result = parseEventPayloadJson(' {"a":1} ');
    expect(result).toEqual({ ok: true, value: { a: 1 } });
  });

  it("empty string yields empty object", () => {
    expect(parseEventPayloadJson("   ")).toEqual({ ok: true, value: {} });
  });

  it("rejects invalid JSON", () => {
    const result = parseEventPayloadJson("{");
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.length).toBeGreaterThan(0);
    }
  });
});
