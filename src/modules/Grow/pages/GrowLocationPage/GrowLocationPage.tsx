import { observer } from "mobx-react-lite";
import { useParams } from "react-router-dom";

import { Spin } from "antd";
import {
  UxEventTimeline,
  UxPageHeader,
  UxSeatGrid,
  techOrganicColors,
  techOrganicSpacing,
  type UxSeatCell,
} from "@growing/ui";

import { useLocation } from "@/core/hooks";
import { formatGrowSubtitle } from "@/modules/Grow/utils/growPresentationUtils";

function mapSeatsToGrid(
  seats: Array<{ id: string; label: string; plantId?: string; status: string }>,
  plants: Array<{ id: string; name: string }>,
): UxSeatCell[] {
  const plantById = new Map(plants.map(plant => [plant.id, plant.name]));

  return seats.map(seat => {
    const plantName = seat.plantId ? plantById.get(seat.plantId) : undefined;
    return {
      id: seat.id,
      label: seat.label,
      state: seat.status !== "active" ? "disabled" : plantName ? "occupied" : "empty",
      plantName,
      stageLabel: plantName ? "активно" : undefined,
    };
  });
}

export const GrowLocationPage = observer(() => {
  const { locationId } = useParams();
  const { data, isLoading } = useLocation(locationId);

  if (isLoading && !data) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: techOrganicSpacing.xl }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!data) {
    return (
      <p style={{ color: techOrganicColors.onSurfaceVariant, margin: 0 }}>
        Локация не найдена.
      </p>
    );
  }

  const seats = data.seats ?? [];
  const plants = data.plantsInLocation ?? [];
  const columns = data.layoutMeta?.gridCols ?? (seats.length > 4 ? 3 : 2);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: techOrganicSpacing.xl }}>
      <UxPageHeader
        variant="detail"
        title={data.name}
        subtitle={formatGrowSubtitle([
          data.seatLayoutMode ?? "layout",
          `${data.occupiedCount ?? plants.length} занято`,
          `${seats.length} мест`,
        ])}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
          gap: techOrganicSpacing.xl,
        }}
      >
        <UxEventTimeline
          title="История ухода"
          items={[]}
          actionLabel="Все события"
        />
        <UxSeatGrid
          title="Карта посадочных мест"
          columns={columns}
          seats={mapSeatsToGrid(seats, plants)}
        />
      </div>
    </div>
  );
});
