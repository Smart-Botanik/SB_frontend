import { observer } from "mobx-react-lite";

import { Spin } from "antd";
import type { UxPlantStageItem } from "@growing/ui";
import {
  UxPageHeader,
  UxPlantStageSection,
  UxQuickActionBar,
  techOrganicColors,
  techOrganicSpacing,
} from "@growing/ui";

import { useAppRouter, usePlants } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";
import type { IPlantPreview } from "@/interfaces";
import {
  formatGrowSubtitle,
  formatPlantPreviewSubtitle,
  groupPlantsByPlacementStage,
} from "@/modules/Grow/utils/growPresentationUtils";

function mapPlantToStageItem(plant: IPlantPreview): UxPlantStageItem {
  return {
    id: plant.id,
    name: plant.title ?? "Растение",
    subtitle: formatPlantPreviewSubtitle(plant),
  };
}

export const GrowPlantsListPage = observer(() => {
  const store = useRootMstStore();
  const { plants, isLoading } = usePlants();
  const { goToGrowPlantPage } = useAppRouter();

  const grouped = groupPlantsByPlacementStage(plants);

  if (isLoading && plants.length === 0) {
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
        title="Растения"
        subtitle={formatGrowSubtitle([`${plants.length} в коллекции`])}
      />

      <UxQuickActionBar
        actions={[
          {
            key: "plant",
            label: "Добавить растение",
            primary: true,
            onClick: () => store.uiModals.openCreatePlant(),
          },
        ]}
      />

      {plants.length === 0 ? (
        <p style={{ color: techOrganicColors.onSurfaceVariant, margin: 0 }}>
          Пока нет растений. Добавьте первое растение в коллекцию.
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: techOrganicSpacing.xl }}>
          <UxPlantStageSection
            stage="planned"
            title="Запланировано"
            count={grouped.planned.length}
            items={grouped.planned.map(mapPlantToStageItem)}
            onItemClick={goToGrowPlantPage}
          />
          <UxPlantStageSection
            stage="pool"
            title="На высадку"
            count={grouped.readyToPlant.length}
            items={grouped.readyToPlant.map(mapPlantToStageItem)}
            onItemClick={goToGrowPlantPage}
          />
          <UxPlantStageSection
            stage="seated"
            title="Высажено"
            count={grouped.seated.length}
            items={grouped.seated.map(mapPlantToStageItem)}
            onItemClick={goToGrowPlantPage}
          />
          {grouped.other.length > 0 ? (
            <UxPlantStageSection
              stage="planned"
              title="Без стадии"
              count={grouped.other.length}
              items={grouped.other.map(mapPlantToStageItem)}
              onItemClick={goToGrowPlantPage}
            />
          ) : null}
        </div>
      )}
    </div>
  );
});
