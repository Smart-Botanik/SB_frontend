import { useCallback, useState } from "react";

import { message } from "antd";

import type { IPlantPreview } from "@/interfaces";

import { useRootMstStore } from "@/core/store-mst/provider";
import { mapPlantModelToPreview } from "@/core/utils/plantMappingUtils";

import type { MstPlantListFields, MstPlantPlacementSeatArgs } from "@growing/mst-models";

function mapResultToPreview(plant: MstPlantListFields): IPlantPreview {
  return mapPlantModelToPreview(plant as Parameters<typeof mapPlantModelToPreview>[0]);
}

export type UsePlantPlacementOptions = {
  onSuccess?: (plant: IPlantPreview) => void;
};

/**
 * REW-06 — data-layer hooks для placement mutations (без UI).
 */
export const usePlantPlacement = (options: UsePlantPlacementOptions = {}) => {
  const store = useRootMstStore();
  const [isPending, setIsPending] = useState(false);

  const run = useCallback(
    async (action: () => Promise<MstPlantListFields>, successMessage: string) => {
      setIsPending(true);
      try {
        const result = await action();
        const preview = mapResultToPreview(result);
        message.success(successMessage);
        options.onSuccess?.(preview);
        return preview;
      } catch (error) {
        console.error("Plant placement failed:", error);
        message.error("Не удалось обновить размещение растения");
        throw error;
      } finally {
        setIsPending(false);
      }
    },
    [options],
  );

  const planPlacement = useCallback(
    (plantId: string, locationId: string) =>
      run(
        () => store.plantPlacementPlan(plantId, locationId),
        "Растение запланировано на локацию",
      ),
    [run, store],
  );

  const queuePlacement = useCallback(
    (plantId: string, locationId: string) =>
      run(
        () => store.plantPlacementQueue(plantId, locationId),
        "Растение добавлено в пул «на высадку»",
      ),
    [run, store],
  );

  const seatPlacement = useCallback(
    (args: MstPlantPlacementSeatArgs) =>
      run(() => store.plantPlacementSeat(args), "Растение высажено"),
    [run, store],
  );

  const transplant = useCallback(
    (plantId: string, toSeatId: string) =>
      run(() => store.plantTransplant(plantId, toSeatId), "Растение пересажено"),
    [run, store],
  );

  return {
    isPending,
    planPlacement,
    queuePlacement,
    seatPlacement,
    transplant,
  };
};
