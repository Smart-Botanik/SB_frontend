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
  loc: Pick<Location, "id" | "name" | "status">
): ILocation => ({
  id: loc.id,
  name: loc.name,
  status: loc.status === "archived" ? ELocationStatus.archived : ELocationStatus.active,
});

/** Дневник из Nest GraphQL (`@growing/contracts` / `Diary`) → доменная модель UI. */
export const mapNestDiaryToIDiary = (diary: {
  id: string;
  title?: string | null;
  body: string;
  createdAt: string;
  locations?: Array<Pick<Location, "id" | "name" | "status">> | null;
}): IDiary => ({
  id: diary.id,
  title: diary.title ?? "",
  createdAt: diary.createdAt,
  description: diary.body,
  poster: { url: "" },
  locations: (diary.locations ?? []).map(nestLocationToILocation),
});

export const mapNestDiaryToPreview = (diary: {
  id: string;
  title?: string | null;
  body: string;
  createdAt: string;
  plants?: { id: string }[] | null;
  locations?: Array<Pick<Location, "id" | "name" | "status">> | null;
}): IDiaryPreview => ({
  ...mapNestDiaryToIDiary(diary),
  plantCount: diary.plants?.length ?? 0,
});
