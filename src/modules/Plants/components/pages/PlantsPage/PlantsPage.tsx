import { observer } from "mobx-react-lite";
import React, { useCallback, useMemo } from "react";

import { useSearchParams } from "react-router-dom";

import { Flex, Tabs, Typography } from "antd";

import { PlantGroupsTab } from "./PlantGroupsTab";
import { PlantsListTab } from "./PlantsListTab";

export type PlantsPageTab = "plants" | "groups";

const TAB_PLANTS: PlantsPageTab = "plants";
const TAB_GROUPS: PlantsPageTab = "groups";

function parseTab(value: string | null): PlantsPageTab {
  return value === TAB_GROUPS ? TAB_GROUPS : TAB_PLANTS;
}

export const PlantsPage = observer(() => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = parseTab(searchParams.get("tab"));

  const setActiveTab = useCallback(
    (tab: PlantsPageTab) => {
      if (tab === TAB_PLANTS) {
        setSearchParams({});
        return;
      }
      setSearchParams({ tab: TAB_GROUPS });
    },
    [setSearchParams],
  );

  const tabItems = useMemo(
    () => [
      {
        key: TAB_PLANTS,
        label: "Растения",
        children: <PlantsListTab />,
      },
      {
        key: TAB_GROUPS,
        label: "Группы",
        children: <PlantGroupsTab />,
      },
    ],
    [],
  );

  return (
    <div style={{ padding: 24 }}>
      <Flex justify="space-between" align="center" style={{ marginBottom: 16 }}>
        <Typography.Title level={4} style={{ margin: 0 }}>
          Растения
        </Typography.Title>
      </Flex>

      <Tabs activeKey={activeTab} onChange={key => setActiveTab(key as PlantsPageTab)} items={tabItems} />
    </div>
  );
});

/** @deprecated merged into PlantsPage tabs */
export const PlantGroupsPage = PlantsPage;

/** @deprecated merged into PlantsPage tabs */
export const PlantBatchesPage = PlantsPage;
