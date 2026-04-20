import React from "react";

import { Tag } from "antd";

import type { IPlantEvent } from "@/interfaces";

import { E_PHASE_LABELS } from "@/core/constants/phaseLabels";
import { getPlantAgeMetrics } from "@/core/utils/plantAgeMetrics";

interface PhaseDisplayProps {
  events: IPlantEvent[];
  /** Если передан current_phase с бэкенда, используется как fallback при отсутствии phase_change событий */
  currentPhaseFromPlant?: string | null;
  compact?: boolean;
}

/**
 * Отображает текущую фазу и счётчик дней (например: "Вегетация: 14-й день").
 */
export const PhaseDisplay: React.FC<PhaseDisplayProps> = ({
  events,
  currentPhaseFromPlant,
  compact = false,
}) => {
  const metrics = getPlantAgeMetrics(events);

  const phase = metrics.currentPhase ?? (currentPhaseFromPlant as keyof typeof E_PHASE_LABELS | undefined);
  const days = metrics.daysInCurrentPhase;

  if (!phase) return null;

  const label = E_PHASE_LABELS[phase] ?? phase;
  const dayLabel =
    days === 0
      ? "сегодня"
      : days === 1
        ? "1-й день"
        : `${days}-й день`;

  if (compact) {
    return (
      <Tag color="blue" title={`${label}: ${dayLabel}`}>
        {label}: {dayLabel}
      </Tag>
    );
  }

  return (
    <span>
      <strong>{label}</strong>
      {dayLabel !== "сегодня" ? `: ${dayLabel}` : ""}
    </span>
  );
};
