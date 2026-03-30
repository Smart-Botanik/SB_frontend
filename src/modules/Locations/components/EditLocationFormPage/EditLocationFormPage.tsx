import React, { useCallback } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { LocationForm, type ILocationFormValues } from "../LocationForm";

import { useReadLocationsQuery, useUpdateLocationMutation } from "@/core/api";
import { routes } from "@/core/routing/routes";

export const EditLocationFormPage: React.FC = () => {
  const { locationId } = useParams();
  const navigate = useNavigate();

  const { data: locations = [] } = useReadLocationsQuery();
  const location = locations.find(l => l.id === locationId) ?? null;

  const [updateLocation, { isLoading: isUpdating }] = useUpdateLocationMutation();

  const handleSubmit = useCallback(
    async (values: ILocationFormValues) => {
      if (!locationId) return;

      await updateLocation({
        documentId: locationId,
        name: values.name,
        status: values.status,
        type: values.locationType,
        sub_type: values.locationType ? values.environment : undefined,
        specs: values.specs,
        wateringType: values.wateringType,
        description: values.description,
        capacity: values.capacity,
      }).unwrap();

      navigate(routes.locations());
    },
    [locationId, updateLocation, navigate]
  );

  return (
    <div style={{ padding: 24 }}>
      <LocationForm location={location} isLoading={isUpdating} onSubmit={handleSubmit} />
    </div>
  );
};
