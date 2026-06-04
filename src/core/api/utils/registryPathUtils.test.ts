import { collectMatchingAutoTagIds } from "@growing/contracts";
import { describe, expect, it } from "vitest";

import { normalizeActionPath } from "@/core/utils/registryPathUtils";

describe("Phase A: autoTagRules eval + registry path utils", () => {
  it("normalizeActionPath trims whitespace", () => {
    expect(normalizeActionPath("  plant.growth.transplant  ")).toBe("plant.growth.transplant");
  });

  it("collectMatchingAutoTagIds matches payload using registry-shaped rules", () => {
    const rules = [
      {
        name: "high humidity",
        tag_id: "tag-humid",
        logic: "AND" as const,
        conditions: [{ field: "environment.humidity", operator: "gte" as const, value: 70 }],
      },
    ];
    const payload = { environment: { humidity: 72 } };
    expect(collectMatchingAutoTagIds(rules, payload)).toEqual(["tag-humid"]);
  });

  it("collectMatchingAutoTagIds returns [] for non-array rules", () => {
    expect(collectMatchingAutoTagIds({ foo: 1 }, { a: 1 })).toEqual([]);
  });
});
