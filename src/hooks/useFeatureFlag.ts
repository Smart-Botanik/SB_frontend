import { featureFlags, type IFeatures } from "../featureFlags";

export const useFeatureFlag = (featureName: keyof IFeatures) => {
  return featureFlags[featureName];
};
