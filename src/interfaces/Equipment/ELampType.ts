export const ELampType = {
  LED: "LED",
  HPS: "HPS",
  MH: "MH",
  CFL: "CFL",
  Mixed: "Mixed",
} as const;

export type ELampType = (typeof ELampType)[keyof typeof ELampType];
