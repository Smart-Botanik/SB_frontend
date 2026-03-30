import React, { useCallback } from "react";

import { useNavigate } from "react-router-dom";

import { LocationForm, type ILocationFormValues } from "../LocationForm";

import { useCreateLocationMutation } from "@/core/api";
import { routes } from "@/core/routing/routes";

export const CreateLocationFormPage: React.FC = () => {
  const navigate = useNavigate();

  const [createLocation, { isLoading: isCreating }] = useCreateLocationMutation();

  const handleSubmit = useCallback(
    async (values: ILocationFormValues) => {
      await createLocation({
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
    [createLocation, navigate]
  );

  return (
    <div style={{ padding: 24 }}>
      <LocationForm isLoading={isCreating} onSubmit={handleSubmit} />
    </div>
  );
};
