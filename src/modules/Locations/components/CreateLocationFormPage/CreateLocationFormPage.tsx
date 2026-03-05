import React, { useCallback } from "react";

import { useNavigate } from "react-router-dom";

import { useCreateLocationMutation } from "@/core/api";
import { routes } from "@/core/routing/routes";
import { LocationForm, type ILocationFormValues } from "../LocationForm";

export const CreateLocationFormPage: React.FC = () => {
  const navigate = useNavigate();

  const [createLocation, { isLoading: isCreating }] = useCreateLocationMutation();

  const handleSubmit = useCallback(
    async (values: ILocationFormValues) => {
      await createLocation({
        name: values.name,
        status: values.status,
        type: values.type,
        sub_type: values.type ? values.sub_type : undefined,
        capacity: values.capacity,
        specs: values.specs,
        description: values.description,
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
