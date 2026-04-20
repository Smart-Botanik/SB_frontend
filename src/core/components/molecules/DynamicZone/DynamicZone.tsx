import React from "react";

import type { TDynamicZoneBlockBase } from "@/interfaces/DynamicZone";

import { getDynamicZoneBlockType } from "@/core/utils";

export type DynamicZoneRenderMap<TBlock extends TDynamicZoneBlockBase> = Record<
  string,
  (block: TBlock, index: number) => React.ReactNode
>;

export interface DynamicZoneProps<TBlock extends TDynamicZoneBlockBase> {
  value?: TBlock[] | null;
  renderers: DynamicZoneRenderMap<TBlock>;
  fallback?: (block: TBlock, index: number) => React.ReactNode;
  wrapper?: (children: React.ReactNode) => React.ReactNode;
}

export function DynamicZone<TBlock extends TDynamicZoneBlockBase>({
  value,
  renderers,
  fallback,
  wrapper,
}: DynamicZoneProps<TBlock>) {
  const nodes = (value ?? []).map((block, index) => {
    const type = getDynamicZoneBlockType(block);
    const render = (type && renderers[type]) || fallback;
    if (!render) return null;
    return (
      <React.Fragment key={(block.id as string) ?? `${type}_${index}`}>
        {render(block, index)}
      </React.Fragment>
    );
  });

  return <>{wrapper ? wrapper(nodes) : nodes}</>;
}
