import React, { useCallback } from "react";

import { useNavigate } from "react-router-dom";

import { LocationForm, type ILocationFormValues } from "../LocationForm";

import { useCreateLocationMutation } from "@/core/api";
import { mapFormSpecsToNestSpecBlocks } from "@/core/utils/locationMappingUtils";
import { routes } from "@/core/routing/routes";

export const CreateLocationFormPage: React.FC = () => {
  const navigate = useNavigate();

  const [createLocation, { isLoading: isCreating }] = useCreateLocationMutation();

  const handleSubmit = useCallback(
    async (values: ILocationFormValues) => {
      const specBlocks = mapFormSpecsToNestSpecBlocks(values.specs);
      const { id } = await createLocation({
        name: values.name,
        status: values.status,
        type: values.locationType ?? undefined,
        subType: values.environment ?? undefined,
        wateringType: values.wateringType ?? undefined,
        description: values.description?.trim() || undefined,
        capacity: values.capacity ?? undefined,
        occupiedSlots: values.occupiedSlots ?? undefined,
        specBlocks: specBlocks.length ? specBlocks : undefined,
      }).unwrap();

      navigate(id ? routes.location(id) : routes.locations());
    },
    [createLocation, navigate]
  );

  return (
    <div style={{ padding: 24 }}>
      <LocationForm isLoading={isCreating} onSubmit={handleSubmit} />
    </div>
  );
};
