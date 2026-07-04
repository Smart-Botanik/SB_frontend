import { observer } from "mobx-react-lite";

import { Spin } from "antd";
import {
  UxLocationCard,
  UxPageHeader,
  UxQuickActionBar,
  techOrganicColors,
  techOrganicSpacing,
} from "@growing/ui";

import { useAppRouter, useLocations } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";
import {
  formatGrowSubtitle,
  formatLocationCardSubtitle,
} from "@/modules/Grow/utils/growPresentationUtils";

export const GrowLocationsListPage = observer(() => {
  const store = useRootMstStore();
  const { locations, isLoading } = useLocations();
  const { goToGrowLocationPage } = useAppRouter();

  const totalPlants = locations.reduce(
    (sum, location) => sum + (location.occupiedCount ?? location.occupied_slots ?? 0),
    0,
  );

  if (isLoading && locations.length === 0) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: techOrganicSpacing.xl }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: techOrganicSpacing.xl }}>
      <UxPageHeader
        variant="section"
        title="Локации"
        subtitle={formatGrowSubtitle([
          `${locations.length} мест`,
          `${totalPlants} растений`,
        ])}
      />

      <UxQuickActionBar
        actions={[
          {
            key: "location",
            label: "Добавить локацию",
            primary: true,
            onClick: () => store.uiModals.openCreateLocation(),
          },
        ]}
      />

      {locations.length === 0 ? (
        <p style={{ color: techOrganicColors.onSurfaceVariant, margin: 0 }}>
          Пока нет локаций. Опишите первое место выращивания — гроубокс, палисадник или комнату.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: techOrganicSpacing.lg,
          }}
        >
          {locations.map((location, index) => (
            <UxLocationCard
              key={location.id}
              title={location.name}
              subtitle={formatLocationCardSubtitle(location)}
              plantCount={location.occupiedCount ?? location.occupied_slots}
              accent={index % 2 === 0 ? "primary" : "secondary"}
              onClick={() => goToGrowLocationPage(location.id)}
              style={{ cursor: "pointer" }}
            />
          ))}
        </div>
      )}
    </div>
  );
});
