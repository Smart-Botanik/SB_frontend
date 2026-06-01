import type { RegistryFieldPattern } from "@growing/contracts";
import { unitPolicyFromPattern, type RegistryUnitPolicy } from "@growing/contracts";

export type {
  KnownConversionProfile,
  RegistryUnitPolicy,
  UnitNormalizeFailure,
  UnitNormalizeFailureCode,
  UnitNormalizeResult,
  UnitNormalizeSuccess,
} from "@growing/contracts";

export {
  KNOWN_CONVERSION_PROFILES,
  convertFromCanonicalUnit,
  convertTemperature,
  convertWithProfile,
  isAmbiguousEcPpmPair,
  normalizeUnitKey,
  normalizeValueToCanonicalUnit,
  requiresConversionProfile,
  resolveAllowedUnits,
  resolveCanonicalUnit,
  resolveDefaultInputUnit,
} from "@growing/contracts";

/** Map GraphQL/registry Field Pattern row to shared unit policy. */
export function unitPolicyFromFieldPattern(
  pattern: Pick<
    RegistryFieldPattern,
    "canonicalUnit" | "allowedUnits" | "defaultInputUnit" | "conversionProfile"
  > | null | undefined,
  fallbackUnit?: string | null,
): RegistryUnitPolicy {
  return unitPolicyFromPattern(pattern, fallbackUnit);
}
