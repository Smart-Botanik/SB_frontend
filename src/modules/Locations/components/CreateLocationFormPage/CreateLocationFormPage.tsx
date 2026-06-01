import React from "react";

import { observer } from "mobx-react-lite";

import { LocationForm } from "../LocationForm";

import { useCreateLocation } from "@/core/hooks";

export const CreateLocationFormPage = observer(() => {
  const { createLocation, isCreating } = useCreateLocation();

  return (
    <div style={{ padding: 24 }}>
      <LocationForm isLoading={isCreating} onSubmit={createLocation} />
    </div>
  );
});
