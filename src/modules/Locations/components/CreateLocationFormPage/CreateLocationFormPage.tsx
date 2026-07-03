import React from "react";

import { ArrowLeftOutlined } from "@ant-design/icons";
import { observer } from "mobx-react-lite";

import { Button } from "antd";
import { UxPageHeader, techOrganicColors, techOrganicSpacing } from "@growing/ui";

import { LocationForm } from "../LocationForm";

import { useAppRouter, useCreateLocation } from "@/core/hooks";

export const CreateLocationFormPage = observer(() => {
  const { goToLocationsPage } = useAppRouter();
  const { createLocation, isCreating } = useCreateLocation({ navigateToDetail: true });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: techOrganicSpacing.xl,
        maxWidth: 640,
        margin: "0 auto",
        width: "100%",
      }}
    >
      <Button
        type="text"
        icon={<ArrowLeftOutlined />}
        onClick={() => goToLocationsPage()}
        style={{
          alignSelf: "flex-start",
          paddingInline: 0,
          height: "auto",
          color: techOrganicColors.secondary,
        }}
      >
        К списку локаций
      </Button>

      <UxPageHeader
        title="Новая локация"
        subtitle="Тип среды, полив, габариты, освещение и вентиляция"
      />

      <div
        style={{
          padding: techOrganicSpacing.lg,
          borderRadius: 16,
          border: `1px solid ${techOrganicColors.outlineVariant}33`,
          background: techOrganicColors.surfaceContainerLowest,
        }}
      >
        <LocationForm isLoading={isCreating} onSubmit={createLocation} />
      </div>
    </div>
  );
});
