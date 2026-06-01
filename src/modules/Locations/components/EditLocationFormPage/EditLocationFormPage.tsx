import React from "react";

import { observer } from "mobx-react-lite";
import { useParams } from "react-router-dom";

import { LocationForm } from "../LocationForm";

import { useEditLocation } from "@/core/hooks";

export const EditLocationFormPage = observer(() => {
  const { locationId } = useParams();
  const { data: location, editLocation, isLoading, isSaving } = useEditLocation(locationId);

  if (!locationId) {
    return <div style={{ padding: 24 }}>Некорректный адрес</div>;
  }

  if (isLoading || !location) {
    return (
      <div style={{ padding: 24 }}>
        {isLoading ? "Загрузка..." : "Локация не найдена"}
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <LocationForm location={location} isLoading={isSaving} onSubmit={editLocation} />
    </div>
  );
});
