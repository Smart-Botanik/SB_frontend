import React, { useCallback } from "react";

import { Alert, Button } from "antd";

import styles from "./DayHealthAlert.module.scss";

import type { IPlantEvent, IHealthComponent } from "@/interfaces";

import { useUpdatePlantEventMutation } from "@/core/api";
import { HEALTH_ISSUE_CATEGORY_OPTIONS } from "@/modules/Plants/forms/HealthEventForm/constants";
import { HEALTH_SEVERITY_OPTIONS } from "@/modules/Plants/forms/HealthEventForm/constants";


interface DayHealthAlertProps {
  healthEvents: IPlantEvent[];
  plantId: string;
}

const severityLabels = Object.fromEntries(
  HEALTH_SEVERITY_OPTIONS.map(o => [o.value, o.label])
);
const categoryLabels = Object.fromEntries(
  HEALTH_ISSUE_CATEGORY_OPTIONS.map(o => [o.value, o.label])
);

export const DayHealthAlert: React.FC<DayHealthAlertProps> = ({
  healthEvents,
  plantId,
}) => {
  const [updatePlantEvent, { isLoading }] = useUpdatePlantEventMutation();

  const handleResolve = useCallback(
    (ev: IPlantEvent) => {
      const payload = ev.payload as IHealthComponent;
      updatePlantEvent({
        documentId: ev.documentId,
        plantId,
        eventDate: ev.eventDate,
        type: "health",
        payload: { ...payload, isResolved: true },
      });
    },
    [plantId, updatePlantEvent]
  );

  if (healthEvents.length === 0) {
    return null;
  }

  return (
    <div className={styles.wrapper}>
      {healthEvents.map(ev => {
        const payload = ev.payload as IHealthComponent;
        const isResolved = payload.isResolved === true;
        const isCritical = payload.severity === "Critical";
        const categoryLabel = categoryLabels[payload.issueCategory] ?? payload.issueCategory;
        const severityLabel = severityLabels[payload.severity] ?? payload.severity;

        return (
          <Alert
            key={ev.documentId}
            type={isCritical ? "error" : "warning"}
            showIcon
            className={`${styles.alertBlock} ${isCritical ? styles.critical : ""}`}
            message={`${categoryLabel} · ${severityLabel}`}
            description={
              <>
                {payload.symptoms && <p>{payload.symptoms}</p>}
                {!isResolved && (
                  <div className={styles.footer}>
                    <Button
                      size="small"
                      loading={isLoading}
                      onClick={() => handleResolve(ev)}
                    >
                      Отметить как решено
                    </Button>
                  </div>
                )}
              </>
            }
          />
        );
      })}
    </div>
  );
};
