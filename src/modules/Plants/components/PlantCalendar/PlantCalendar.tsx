import React, { useCallback, useMemo } from "react";

import type { Dayjs } from "dayjs";

import dayjs from "dayjs";
import "dayjs/locale/ru";
import { ExclamationCircleFilled, LeftOutlined, RightOutlined } from "@ant-design/icons";
import { Button, Calendar, DatePicker, Spin } from "antd";
import classNames from "classnames";

import { PhaseDisplay } from "../PhaseDisplay/PhaseDisplay";

import styles from "./PlantCalendar.module.scss";

import type { EPeriod } from "@/core/enums";
import type {
  IPlantEvent,
  IWateringComponent,
  IEnvironmentComponent,
  ITrainingComponent,
  IHealthComponent,
  EHealthSeverity,
} from "@/interfaces";

import { EPlantPeriod } from "@/core/enums";
import { E_TRAINING_LABELS } from "@/modules/Plants/components/PlantTimeline/constants";

const getDayOrder = (
  date: Dayjs,
  startedAt: string | undefined
): number | null => {
  if (!startedAt) return null;
  const start = dayjs(startedAt).startOf("day");
  const cell = date.startOf("day");
  if (cell.isBefore(start)) return null;
  return cell.diff(start, "day") + 1;
};

const getWeekOrder = (dayOrder: number | null): number | null => {
  if (dayOrder == null) return null;
  return Math.ceil(dayOrder / 7);
};

const isStartDate = (date: Dayjs, startedAt?: string): boolean =>
  !!startedAt && dayjs(startedAt).isSame(date, "day");

const PERIOD_CLASS_MAP: Partial<Record<EPeriod, string>> = {
  [EPlantPeriod.GERM]: styles.periodGermination,
  [EPlantPeriod.VEGA]: styles.periodVegetation,
  [EPlantPeriod.BLOOM]: styles.periodBloom,
  [EPlantPeriod.HARVEST]: styles.periodHarvest,
};


interface PlantCalendarProps {
  events: IPlantEvent[];
  isLoading: boolean;
  currentMonth: Dayjs;
  startedAt?: string;
  period?: EPeriod;
  /** Текущая фаза с бэкенда (Plant.current_phase) — fallback при отсутствии phase_change событий */
  currentPhaseFromPlant?: string | null;
  onDateClick: (date: Dayjs) => void;
  onAddEventClick: (date: Dayjs) => void;
  onPanelChange: (date: Dayjs) => void;
}

const formatWateringLine = (
  index: number,
  payload: IWateringComponent
): { text: string; hasNutrients: boolean } => {
  const volSol = payload.solution?.volume?.value;
  const volDrain = payload.drainage?.volume?.value;
  const ph = payload.solution?.ph?.value;
  const volStr =
    volSol != null && volDrain != null
      ? `${volSol} → ${volDrain}`
      : volSol != null
        ? `${volSol}`
        : volDrain != null
          ? `→ ${volDrain}`
          : "—";
  const phStr = ph != null ? ph.toFixed(1) : "—";
  const hasNutrients = (payload.nutrients?.length ?? 0) > 0;
  return {
    text: `🚿 ${index + 1}: ${volStr} | 🧪 ${phStr}`,
    hasNutrients,
  };
};

export const PlantCalendar: React.FC<PlantCalendarProps> = ({
  events,
  isLoading,
  currentMonth,
  startedAt,
  period,
  currentPhaseFromPlant,
  onDateClick,
  onAddEventClick,
  onPanelChange,
}) => {
  const today = useMemo(() => dayjs().startOf("day"), []);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, IPlantEvent[]>();
    for (const ev of events) {
      const key = dayjs(ev.eventDate).format("YYYY-MM-DD");
      const list = map.get(key) ?? [];
      list.push(ev);
      map.set(key, list);
    }
    return map;
  }, [events]);

  const fullCellRender = useCallback(
    (date: Dayjs, info: { type: string }) => {
      if (info.type !== "date") return null;

      const dayOrder = getDayOrder(date, startedAt);
      const weekOrder = getWeekOrder(dayOrder);
      const isStart = isStartDate(date, startedAt);
      const isToday = date.startOf("day").isSame(today);
      const dateKey = date.format("YYYY-MM-DD");
      const cellEvents = eventsByDate.get(dateKey) ?? [];

      const waterings = cellEvents.filter(ev => ev.type === "watering");
      const envEvents = cellEvents.filter(ev => ev.type === "environment");
      const lastEnv = envEvents.length > 0
        ? envEvents[envEvents.length - 1].payload as IEnvironmentComponent
        : null;
      const techniques = [
        ...new Set(
          cellEvents
            .filter(ev => ev.type === "training")
            .map(ev => (ev.payload as ITrainingComponent).technique)
            .filter(Boolean)
        ),
      ];

      const healthEvents = cellEvents.filter(
        (ev): ev is IPlantEvent & { type: "health"; payload: IHealthComponent } =>
          ev.type === "health" && ev.payload != null && "severity" in ev.payload
      );

      const periodClass = period ? PERIOD_CLASS_MAP[period] : undefined;

      const severityLabel: Record<EHealthSeverity, string> = {
        Critical: "Критично",
        High: "Высокий",
        Medium: "Средний",
        Low: "Низкий",
      };

      return (
        <div
          className={classNames(
            "ant-picker-cell-inner",
            "ant-picker-calendar-date",
            periodClass,
            { "ant-picker-calendar-date-today": isToday }
          )}
        >
          <div className={styles.cellHeader}>
            {isStart ? (
              <span className={classNames(styles.headlineBadge, styles.headlineStart)}>
                Старт
              </span>
            ) : (
              <span />
            )}
            <span
              className="ant-picker-calendar-date-value"
              role="button"
              tabIndex={0}
              onClick={e => {
                e.stopPropagation();
                onDateClick(date);
              }}
              onKeyDown={e => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  onDateClick(date);
                }
              }}
            >
              {String(date.date()).padStart(2, "0")}
            </span>
            {healthEvents.length > 0 && (
              <span
                className={styles.healthDayIndicator}
                title="Есть события здоровья"
              />
            )}
            <span
              className={styles.addEventIcon}
              role="button"
              tabIndex={0}
              onClick={e => {
                e.stopPropagation();
                e.preventDefault();
                onAddEventClick(date);
              }}
              onKeyDown={e => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  onAddEventClick(date);
                }
              }}
            >
              +
            </span>
          </div>
          <div className={classNames("ant-picker-calendar-date-content", styles.cellContent)}>
            {dayOrder != null && (
              <span className={styles.dayOrder}>
                {dayOrder} день{weekOrder != null ? ` · ${weekOrder} нед` : ""}
              </span>
            )}
            {waterings.length > 0 && (
              <div className={styles.wateringsList}>
                {waterings.slice(0, 2).map((ev, i) => {
                  const w = ev.payload as IWateringComponent;
                  const { text, hasNutrients } = formatWateringLine(i, w);
                  return (
                    <div key={ev.documentId} className={styles.wateringLine}>
                      <span className={styles.fertilizerIcon}>
                        {hasNutrients ? "🧪" : "💧"}
                      </span>
                      {text}
                    </div>
                  );
                })}
                {waterings.length > 2 && (
                  <span className={styles.moreWaterings}>
                    +{waterings.length - 2}
                  </span>
                )}
              </div>
            )}
            {lastEnv && (lastEnv.temperature?.value != null || lastEnv.humidity != null) && (
              <div className={styles.envMetrics}>
                {lastEnv.temperature?.value != null && (
                  <span>🌡 {lastEnv.temperature.value}°C</span>
                )}
                {lastEnv.humidity != null && (
                  <span>
                    {lastEnv.temperature?.value != null ? " · " : ""}
                    H {lastEnv.humidity}%
                  </span>
                )}
              </div>
            )}
            {techniques.length > 0 && (
              <div className={styles.techniquesList}>
                {techniques.slice(0, 3).map(t => (
                  <span key={t} className={styles.techniqueBadge}>
                    {E_TRAINING_LABELS[t] ?? t}
                  </span>
                ))}
              </div>
            )}
            {healthEvents.length > 0 && (
              <div className={styles.healthList}>
                {healthEvents.slice(0, 3).map(ev => {
                  const severity = (ev.payload as IHealthComponent).severity ?? "Medium";
                  const isCritical = severity === "Critical";
                  const isHigh = severity === "High";
                  if (isCritical || isHigh) {
                    return (
                      <span
                        key={ev.documentId}
                        className={classNames(
                          styles.healthIcon,
                          isCritical ? styles.healthSeverityCritical : styles.healthSeverityHigh
                        )}
                        title={severityLabel[severity]}
                      >
                        <ExclamationCircleFilled />
                      </span>
                    );
                  }
                  return (
                    <span
                      key={ev.documentId}
                      className={classNames(
                        styles.healthSeverityTag,
                        severity === "Medium" && styles.healthSeverityMedium,
                        severity === "Low" && styles.healthSeverityLow
                      )}
                    >
                      {severityLabel[severity]}
                    </span>
                  );
                })}
                {healthEvents.length > 3 && (
                  <span className={styles.moreHealth}>+{healthEvents.length - 3}</span>
                )}
              </div>
            )}
          </div>
        </div>
      );
    },
    [startedAt, period, eventsByDate, today, onDateClick, onAddEventClick]
  );

  const handlePanelChange = useCallback(
    (date: Dayjs) => {
      onPanelChange(date);
    },
    [onPanelChange]
  );

  const handleSelect = useCallback(
    (date: Dayjs) => {
      onDateClick(date);
    },
    [onDateClick]
  );

  const handleHeaderAddClick = useCallback(() => {
    onAddEventClick(dayjs());
  }, [onAddEventClick]);

  const handlePrevMonth = useCallback(() => {
    onPanelChange(currentMonth.subtract(1, "month"));
  }, [currentMonth, onPanelChange]);

  const handleNextMonth = useCallback(() => {
    onPanelChange(currentMonth.add(1, "month"));
  }, [currentMonth, onPanelChange]);

  const handleMonthYearChange = useCallback(
    (date: Dayjs | null) => {
      if (date) onPanelChange(date.startOf("month"));
    },
    [onPanelChange]
  );

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <Spin tip="Загрузка..." />
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <Calendar
        value={currentMonth}
        onSelect={handleSelect}
        onPanelChange={handlePanelChange}
        fullCellRender={fullCellRender}
        headerRender={({ value }) => (
          <div className={styles.calendarHeader}>
            <div className={styles.calendarHeaderLeft}>
              <PhaseDisplay
                events={events}
                currentPhaseFromPlant={currentPhaseFromPlant}
                compact
              />
              <Button
                type="text"
                size="small"
                icon={<LeftOutlined />}
                onClick={handlePrevMonth}
                aria-label="Предыдущий месяц"
                className={styles.navButton}
              />
              <DatePicker
                picker="month"
                value={value}
                onChange={handleMonthYearChange}
                format="MMMM YYYY"
                allowClear={false}
                variant="borderless"
                className={styles.monthYearPicker}
                suffixIcon={null}
              />
              <Button
                type="text"
                size="small"
                icon={<RightOutlined />}
                onClick={handleNextMonth}
                aria-label="Следующий месяц"
                className={styles.navButton}
              />
            </div>
            <Button type="dashed" size="small" onClick={handleHeaderAddClick}>
              Добавить событие
            </Button>
          </div>
        )}
      />
    </div>
  );
};
