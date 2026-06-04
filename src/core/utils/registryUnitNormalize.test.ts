import { describe, expect, it } from "vitest";

import { buildNormalizedValuesJson } from "@growing/contracts";

import {
  convertFromCanonicalUnit,
  convertTemperature,
  normalizeValueToCanonicalUnit,
  requiresConversionProfile,
  unitPolicyFromFieldPattern,
} from "./registryUnitNormalize";

describe("registryUnitNormalize", () => {
  const temperaturePolicy = {
    canonicalUnit: "C",
    allowedUnits: ["C", "F"],
    defaultInputUnit: "C",
    conversionProfile: "temperature_c_f",
  };

  it("passes through when input unit equals canonical", () => {
    const result = normalizeValueToCanonicalUnit(22.5, "C", temperaturePolicy);
    expect(result).toEqual({
      ok: true,
      value: 22.5,
      canonicalUnit: "C",
      inputUnit: "C",
    });
  });

  it("converts F to C deterministically without requiring EC/PPM profile semantics", () => {
    const result = normalizeValueToCanonicalUnit(32, "F", temperaturePolicy);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.canonicalUnit).toBe("C");
      expect(result.value).toBeCloseTo(0, 5);
    }
  });

  it("converts C to F for display via convertFromCanonicalUnit", () => {
    const result = convertFromCanonicalUnit(0, "F", temperaturePolicy);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toBeCloseTo(32, 5);
      expect(result.inputUnit).toBe("F");
    }
  });

  it("rejects EC to PPM without conversionProfile", () => {
    const policy = {
      canonicalUnit: "ppm",
      allowedUnits: ["ppm", "ec"],
      defaultInputUnit: "ppm",
    };
    const result = normalizeValueToCanonicalUnit(1.2, "ec", policy);
    expect(result).toMatchObject({
      ok: false,
      code: "conversion_requires_profile",
    });
  });

  it("converts EC to PPM with explicit profile factor 500", () => {
    const policy = {
      canonicalUnit: "ppm",
      allowedUnits: ["ppm", "ec"],
      defaultInputUnit: "ppm",
      conversionProfile: "tds.ec_ppm_500.v1",
    };
    const result = normalizeValueToCanonicalUnit(1.2, "ec", policy);
    expect(result).toEqual({
      ok: true,
      value: 600,
      canonicalUnit: "ppm",
      inputUnit: "ec",
    });
  });

  it("flags EC/PPM pairs as profile-required", () => {
    expect(requiresConversionProfile("ec", "ppm")).toBe(true);
    expect(requiresConversionProfile("C", "F")).toBe(false);
  });

  it("maps field pattern GraphQL shape to unit policy", () => {
    expect(
      unitPolicyFromFieldPattern({
        canonicalUnit: "C",
        allowedUnits: ["C", "F"],
        defaultInputUnit: "C",
        conversionProfile: "temperature_c_f",
      }),
    ).toEqual(temperaturePolicy);
  });

  it("convertTemperature is symmetric within tolerance", () => {
    const c = 21.3;
    const f = convertTemperature(c, "C", "F");
    const back = convertTemperature(f, "F", "C");
    expect(back).toBeCloseTo(c, 5);
  });

  it("buildNormalizedValuesJson converts runtime form row to canonical valuesJson", () => {
    const result = buildNormalizedValuesJson([
      {
        field: {
          fieldId: "plant.env.temperature",
          valueType: "number",
          unit: "C",
        },
        pattern: {
          canonicalUnit: "C",
          allowedUnits: ["C", "F"],
          defaultInputUnit: "C",
          conversionProfile: "temperature_c_f",
        },
        input: { value: 32, unit: "F" },
      },
    ]);

    expect(result.errors).toEqual([]);
    expect(result.valuesJson).toEqual({
      "plant.env.temperature": 0,
    });
  });
});
