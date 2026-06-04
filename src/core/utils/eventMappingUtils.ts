import type { Event } from "@growing/contracts";
import type { EventModelType } from "@growing/mst-models";

export function mapEventModelToEvent(model: EventModelType): Event {
  return {
    __typename: "Event",
    id: model.id,
    actionPath: model.actionPath ?? "",
    targetType: model.targetType ?? "",
    targetId: model.targetId ?? "",
    payload: (model.payload ?? {}) as Event["payload"],
    registryVersion: model.registryVersion ?? null,
    registrySnapshot: (model.registrySnapshot ?? null) as Event["registrySnapshot"],
    payloadSchemaVersion: model.payloadSchemaVersion ?? null,
    handlerVersion: model.handlerVersion ?? null,
    timestamp: String(model.timestamp ?? ""),
    isSystem: model.isSystem ?? false,
  };
}
