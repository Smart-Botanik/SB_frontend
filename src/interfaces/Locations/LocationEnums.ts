export const ELocationStatus = {
  active: "active",
  archived: "archived",
} as const;

export type ELocationStatus = (typeof ELocationStatus)[keyof typeof ELocationStatus];

export const ELocationType = {
  indoor: "indoor",
  outdoor: "outdoor",
  greenhouse: "greenhouse",
} as const;

export type ELocationType = (typeof ELocationType)[keyof typeof ELocationType];

export const ELocationSubType = {
  indoor_growbox: "indoor_growbox",
  indoor_cabinet: "indoor_cabinet",
  indoor_pc_case: "indoor_pc_case",
  indoor_shelf: "indoor_shelf",
  indoor_table: "indoor_table",
  indoor_room: "indoor_room",
  outdoor_bed: "outdoor_bed",
  outdoor_soil: "outdoor_soil",
  outdoor_pot: "outdoor_pot",
  greenhouse_classic: "greenhouse_classic",
  greenhouse_tunnel: "greenhouse_tunnel",
} as const;

export type ELocationSubType = (typeof ELocationSubType)[keyof typeof ELocationSubType];

/** ADR-0013 — режим посадочных мест на Location. */
export const ESeatLayoutMode = {
  fixed_grid: "fixed_grid",
  unlimited: "unlimited",
  simple_counter: "simple_counter",
} as const;

export type ESeatLayoutMode = (typeof ESeatLayoutMode)[keyof typeof ESeatLayoutMode];
