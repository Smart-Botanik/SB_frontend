import type { DiaryModelType } from "@growing/mst-models";
import type { Location } from "@growing/contracts";

import type { ICreateDiaryForm, IDiary, IDiaryPreview, ILocation } from "@/interfaces";
import { ELocationStatus } from "@/interfaces/Locations/LocationEnums";

/**
 * Преобразует данные дневника в значения формы для редактирования
 */
export const mapDiaryToFormValues = ({
  locations,
  title,
  description,
}: Partial<IDiary>): ICreateDiaryForm => ({
  locations,
  title,
  description,
});

export const nestLocationToILocation = (
  loc: Pick<Location, "id" | "name" | "status"> & { wateringType?: Location["wateringType"] | null },
): ILocation => ({
  id: loc.id,
  name: loc.name,
  status: loc.status === "archived" ? ELocationStatus.archived : ELocationStatus.active,
  ...(loc.wateringType != null && { wateringType: loc.wateringType as ILocation["wateringType"] }),
});

/** Дневник из Nest GraphQL (`@growing/contracts` / `Diary`) → доменная модель UI. */
export const mapNestDiaryToIDiary = (diary: {
  id: string;
  title?: string | null;
  body: string;
  current?: Record<string, unknown> | null;
  createdAt: string;
  locations?: Array<
    Pick<Location, "id" | "name" | "status"> & { wateringType?: Location["wateringType"] | null }
  > | null;
}): IDiary => ({
  id: diary.id,
  title: diary.title ?? "",
  createdAt: diary.createdAt,
  description: diary.body,
  current: diary.current ?? null,
  poster: { url: "" },
  locations: (diary.locations ?? []).map(nestLocationToILocation),
});

export const mapNestDiaryToPreview = (diary: {
  id: string;
  title?: string | null;
  body: string;
  current?: Record<string, unknown> | null;
  createdAt: string;
  plants?: { id: string }[] | null;
  locations?: Array<
    Pick<Location, "id" | "name" | "status"> & { wateringType?: Location["wateringType"] | null }
  > | null;
}): IDiaryPreview => ({
  ...mapNestDiaryToIDiary(diary),
  plantCount: diary.plants?.length ?? 0,
});

/** MST Diary model → доменная модель UI. */
export const mapDiaryModelToIDiary = (diary: DiaryModelType): IDiary =>
  mapNestDiaryToIDiary({
    id: diary.id,
    title: diary.title,
    body: diary.body ?? "",
    current: (diary.current as Record<string, unknown> | null | undefined) ?? null,
    createdAt: String(diary.createdAt),
    locations:
      diary.locations?.map(loc => ({
        id: loc.id,
        name: loc.name ?? "",
        status: loc.status as Location["status"],
        ...(loc.wateringType != null && { wateringType: loc.wateringType }),
      })) ?? null,
  });
