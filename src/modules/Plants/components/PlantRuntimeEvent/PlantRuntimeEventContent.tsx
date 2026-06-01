import React from "react";

import { observer } from "mobx-react-lite";
import { Tag, Typography } from "antd";
import type { Event } from "@growing/contracts";

import { PlantNestEventTagsCell } from "@/modules/Plants/components/NestPlantEventsMvp/PlantNestEventTagsCell";

type PlantRuntimeEventContentProps = {
  event: Event;
  showAutoTags?: boolean;
};

function formatPayloadPreview(payload: unknown): string {
  if (payload == null) {
    return "—";
  }
  if (typeof payload === "string") {
    return payload;
  }
  try {
    return JSON.stringify(payload);
  } catch {
    return String(payload);
  }
}

export const PlantRuntimeEventContent = observer(function PlantRuntimeEventContent({
  event,
  showAutoTags = true,
}: PlantRuntimeEventContentProps) {
  const actionPath = event.actionPath?.trim() ?? "—";
  const preview = formatPayloadPreview(event.payload);

  return (
    <div>
      <Typography.Text strong>{actionPath}</Typography.Text>
      {showAutoTags && (
        <div style={{ marginTop: 4, marginBottom: 4 }}>
          <PlantNestEventTagsCell event={event} />
        </div>
      )}
      <Typography.Paragraph
        type="secondary"
        ellipsis={{ rows: 2 }}
        style={{ marginBottom: 0 }}
      >
        {preview}
      </Typography.Paragraph>
      {event.isSystem ? (
        <Tag color="default" style={{ marginTop: 4 }}>
          system
        </Tag>
      ) : null}
    </div>
  );
});
