import React from "react";

import { observer } from "mobx-react-lite";

import { Typography } from "antd";

import { LocationForm } from "../LocationForm";

import { useCreateLocation } from "@/core/hooks";

export const CreateLocationFormPage = observer(() => {
  const { createLocation, isCreating } = useCreateLocation();

  return (
    <div style={{ padding: 24 }}>
      <Typography.Title level={3} style={{ marginTop: 0, marginBottom: 8 }}>
        Новая локация
      </Typography.Title>
      <Typography.Paragraph type="secondary" style={{ marginBottom: 20 }}>
        Пространственный контейнер: название, полив и описание. Среда выращивания — в разделе «Окружения».
      </Typography.Paragraph>
      <LocationForm isLoading={isCreating} onSubmit={createLocation} />
    </div>
  );
});
