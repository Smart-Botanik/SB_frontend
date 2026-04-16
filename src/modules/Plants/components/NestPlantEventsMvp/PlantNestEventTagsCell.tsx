import React, { useMemo } from "react";

import * as growingContracts from "@growing/contracts";
import { skipToken } from "@reduxjs/toolkit/query";
import { Tag, Typography } from "antd";

import type { Event } from "@growing/contracts";

import { useGetActionPathRegistryQuery } from "@/core/api";

type PlantNestEventTagsCellProps = {
  event: Event;
};

export const PlantNestEventTagsCell: React.FC<PlantNestEventTagsCellProps> = ({
  event,
}) => {
  const { data: registry, isFetching, isError } = useGetActionPathRegistryQuery(
    event.actionPath?.trim() ? event.actionPath.trim() : skipToken,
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
      {tagIds.map((id) => (
        <Tag key={id} style={{ marginBottom: 4 }}>
          {id}
        </Tag>
      ))}
    </>
  );
};
