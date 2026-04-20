import React, { useCallback } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { LocationForm, type ILocationFormValues } from "../LocationForm";

import { useReadLocationQuery, useUpdateLocationMutation } from "@/core/api";
import { mapFormSpecsToNestSpecBlocks } from "@/core/utils/locationMappingUtils";
import { routes } from "@/core/routing/routes";

export const EditLocationFormPage: React.FC = () => {
  const { locationId } = useParams();
  const navigate = useNavigate();

  const { data: location = null, isLoading: isLoadingLocation } = useReadLocationQuery(
    { id: locationId ?? "" },
    { skip: !locationId }
  );

  const [updateLocation, { isLoading: isUpdating }] = useUpdateLocationMutation();

  const handleSubmit = useCallback(
    async (values: ILocationFormValues) => {
      if (!locationId) return;

      const specBlocks = mapFormSpecsToNestSpecBlocks(values.specs);

      await updateLocation({
        id: locationId,
        input: {
          name: values.name,
          status: values.status,
          type: values.locationType ?? null,
          subType: values.environment ?? null,
          wateringType: values.wateringType ?? null,
          description: values.description?.trim() ? values.description.trim() : null,
          capacity: values.capacity ?? null,
          occupiedSlots: values.occupiedSlots ?? null,
          specBlocks,
        },
      }).unwrap();

      navigate(routes.location(locationId));
    },
    [locationId, updateLocation, navigate]
  );

  if (!locationId) {
    return <div style={{ padding: 24 }}>Некорректный адрес</div>;
  }

  if (isLoadingLocation || !location) {
    return (
      <div style={{ padding: 24 }}>
        {isLoadingLocation ? "Загрузка..." : "Локация не найдена"}
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <LocationForm location={location} isLoading={isUpdating} onSubmit={handleSubmit} />
    </div>
  );
};
