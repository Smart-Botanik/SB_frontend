/** Projection JSON on CultivationUnit (`current`). */

export type TCultivationUnitMediaRef = {
  id: string;
  url: string;
};

export type TCultivationUnitCurrent = {
  media?: {
    cover?: TCultivationUnitMediaRef | null;
    /** Reserved for future event-attached photos (Nest event payloads). */
    eventPhotoRefs?: TCultivationUnitMediaRef[];
  };
};

export function parseCultivationUnitCurrent(raw: unknown): TCultivationUnitCurrent {
  if (!raw || typeof raw !== "object") {
    return {};
  }

  const root = raw as Record<string, unknown>;
  const media = root.media;
  if (!media || typeof media !== "object") {
    return {};
  }

  const mediaObj = media as Record<string, unknown>;
  const cover = parseMediaRef(mediaObj.cover);
  const eventPhotoRefs = Array.isArray(mediaObj.eventPhotoRefs)
    ? mediaObj.eventPhotoRefs
        .map(parseMediaRef)
        .filter((item): item is TCultivationUnitMediaRef => item != null)
    : undefined;

  return {
    media: {
      cover,
      ...(eventPhotoRefs?.length ? { eventPhotoRefs } : {}),
    },
  };
}

function parseMediaRef(value: unknown): TCultivationUnitMediaRef | null | undefined {
  if (value == null) {
    return value === null ? null : undefined;
  }
  if (typeof value !== "object") {
    return undefined;
  }
  const ref = value as Record<string, unknown>;
  const id = typeof ref.id === "string" ? ref.id : "";
  const url = typeof ref.url === "string" ? ref.url : "";
  if (!id || !url) {
    return undefined;
  }
  return { id, url };
}

export function mergeCultivationUnitCurrent(
  existing: unknown,
  patch: Partial<TCultivationUnitCurrent>,
): TCultivationUnitCurrent {
  const base = parseCultivationUnitCurrent(existing);
  return {
    ...base,
    media: {
      ...base.media,
      ...patch.media,
    },
  };
}
