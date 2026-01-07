import features from "../features.json";

export type IFeatures = typeof features;

export const featureFlags: IFeatures = features;
