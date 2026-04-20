export type TParseEventPayloadResult = { ok: true; value: unknown } | { ok: false; error: string };

export function parseEventPayloadJson(text: string): TParseEventPayloadResult {
  const trimmed = text.trim();
  if (!trimmed) {
    return { ok: true, value: {} };
  }
  try {
    return { ok: true, value: JSON.parse(trimmed) as unknown };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Некорректный JSON",
    };
  }
}
