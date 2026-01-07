import { featureFlags, type IFeatures } from "@/core/featureFlags";

export const useFeatureFlag = (featureName: keyof IFeatures) => {
  return featureFlags[featureName];
};
