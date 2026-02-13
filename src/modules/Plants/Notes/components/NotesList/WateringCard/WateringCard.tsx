import React, { useState } from "react";

import { Popover, Tag } from "antd";

import type { IWateringItem } from "@/interfaces/Notes/IWatering";
import type { INutrientItem } from "@/interfaces/INutrient";

import styles from "./WateringCard.module.scss";

const NUTRIENTS_VISIBLE = 3;

function formatMetricsLine(ph: number | undefined, ppm: number | undefined, vol: string): string {
  const parts: string[] = [];
  if (ph != null) parts.push(`pH ${ph}`);
  if (ppm != null) parts.push(`ppm ${ppm}`);
  if (vol) parts.push(vol);
  return parts.join(", ") + (parts.length ? ";" : "");
}

function formatNutrientLine(n: INutrientItem): string {
  const name = n.product?.name ?? "—";
  const amount = n.amount?.value != null ? `${n.amount.value}ml / 1l` : "";
  return amount ? `${name} ${amount}` : name;
}

interface IWateringCardProps {
  watering: IWateringItem;
  /** Код фильтра «Темп» для подсветки блока ph/ppm/L */
  dataFilterTemp?: string;
}

export const WateringCard: React.FC<IWateringCardProps> = ({
  watering,
  dataFilterTemp,
}) => {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const nutrients = watering.nutrients ?? [];
  const visible = nutrients.slice(0, NUTRIENTS_VISIBLE);
  const rest = nutrients.slice(NUTRIENTS_VISIBLE);
  const solutionPh = watering.solution?.ph?.value;
  const solutionPpm = watering.solution?.tds?.value;
  const solutionVol =
    watering.solution?.volume?.value != null
      ? `${watering.solution.volume.value}${watering.solution.volume?.unit ?? "l"}`
      : "";
  const drainagePh = watering.drainage?.ph?.value;
  const drainagePpm = watering.drainage?.tds?.value;
  const drainageVol =
    watering.drainage?.volume?.value != null
      ? `${watering.drainage.volume.value}${watering.drainage.volume?.unit ?? "l"}`
      : "";

  const solutionMetrics = formatMetricsLine(solutionPh, solutionPpm, solutionVol);
  const drainageMetrics = formatMetricsLine(drainagePh, drainagePpm, drainageVol);

  const rootProps = dataFilterTemp ? { "data-filter": dataFilterTemp } : {};

  return (
    <div className={styles.root} {...rootProps}>
      <div className={styles.section}>
        <div className={styles.left}>
          <span className={styles.label}>
            Компот <span className={styles.arrow}>→</span>
          </span>
        </div>
        <div className={styles.metrics}>{solutionMetrics || "—"}</div>
      </div>
      {nutrients.length > 0 && (
        <div className={styles.nutrientsRow}>
          {visible.map((n, i) => (
            <Tag key={n.id ?? i} className={styles.nutrientTag}>
              {formatNutrientLine(n)}
            </Tag>
          ))}
          {rest.length > 0 && (
            <Popover
              open={popoverOpen}
              onOpenChange={setPopoverOpen}
              content={
                <ul className={styles.nutrientListPopover}>
                  {rest.map((n, i) => (
                    <li key={n.id ?? i}>{formatNutrientLine(n)}</li>
                  ))}
                </ul>
              }
              title={`Ещё удобрений: ${rest.length}`}
              trigger="click"
            >
              <Tag className={styles.moreTag}>+{rest.length} ещё</Tag>
            </Popover>
          )}
        </div>
      )}
      <div className={styles.section}>
        <div className={styles.left}>
          <span className={styles.label}>
            Дренаж <span className={styles.arrow}>←</span>
          </span>
        </div>
        <div className={styles.metrics}>{drainageMetrics || "—"}</div>
      </div>
    </div>
  );
};
