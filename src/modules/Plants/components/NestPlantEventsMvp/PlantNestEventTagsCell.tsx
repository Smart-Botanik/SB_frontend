import React, { useMemo } from "react";

import * as growingContracts from "@growing/contracts";
import { observer } from "mobx-react-lite";
import { Tag, Typography } from "antd";

import type { Event } from "@growing/contracts";

import { useActionPathRegistry } from "@/core/hooks";

type PlantNestEventTagsCellProps = {
  event: Event;
};

export const PlantNestEventTagsCell = observer(function PlantNestEventTagsCell({
  event,
}: PlantNestEventTagsCellProps) {
  const actionPath = event.actionPath?.trim() ?? "";
  const { data: registry, isFetching, isError } = useActionPathRegistry(
    actionPath || undefined,
  );

  const tagIds = useMemo(
    () =>
      growingContracts.collectMatchingAutoTagIds(
        registry?.autoTagRules ?? null,
        event.payload,
      ),
    [registry?.autoTagRules, event.payload],
  );

  if (isError) {
    return <Typography.Text type="danger">реестр</Typography.Text>;
  }

  if (isFetching && !registry) {
    return <Typography.Text type="secondary">…</Typography.Text>;
  }

  if (!tagIds.length) {
    return <Typography.Text type="secondary">—</Typography.Text>;
  }

  return (
    <>
      {tagIds.map(id => (
        <Tag key={id} style={{ marginBottom: 4 }}>
          {id}
        </Tag>
      ))}
    </>
  );
});
