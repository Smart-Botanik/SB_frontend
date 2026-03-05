export type TDynamicZoneDiscriminatorKey = "__typename" | "__component";

export type TDynamicZoneBlockBase = {
  id?: string | number;
  __typename?: string;
  __component?: string;
};

export type TDynamicZoneBlock = TDynamicZoneBlockBase & Record<string, unknown>;

export type TDynamicZone<TBlock extends TDynamicZoneBlockBase = TDynamicZoneBlock> =
  | TBlock[]
  | undefined
  | null;
