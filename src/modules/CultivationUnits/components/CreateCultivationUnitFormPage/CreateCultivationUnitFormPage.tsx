import React from "react";

import { observer } from "mobx-react-lite";

import { Typography } from "antd";

import { CultivationUnitForm } from "../CultivationUnitForm";

import { useCreateCultivationUnit } from "@/core/hooks";

export const CreateCultivationUnitFormPage = observer(() => {
  const {
    createCultivationUnit,
    isCreating,
    defaultPrimaryLocationId,
    defaultLocationType,
    defaultEnvironment,
  } = useCreateCultivationUnit();

  return (
    <div style={{ padding: 24 }}>
      <Typography.Title level={3} style={{ marginTop: 0 }}>
        Новое окружение
      </Typography.Title>
      <Typography.Paragraph type="secondary">
        Укажите тип среды, оборудование и места для выращивания.
      </Typography.Paragraph>
      <CultivationUnitForm
        defaultPrimaryLocationId={defaultPrimaryLocationId}
        defaultLocationType={defaultLocationType}
        defaultEnvironment={defaultEnvironment}
        isLoading={isCreating}
        onSubmit={createCultivationUnit}
      />
    </div>
  );
});
