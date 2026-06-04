import React from "react";

import dayjs from "dayjs";

import { CreatePlantEventModal, type ICreatePlantEventFormValues } from "./CreatePlantEventModal";

import { useCreatePlantNestEventFromLegacyForm } from "@/core/hooks/useCreatePlantNestEventFromLegacyForm";

interface CreatePlantEventModalContainerProps {
  open: boolean;
  plantId: string;
  defaultDate: dayjs.Dayjs;
  onClose: () => void;
  onSuccess?: () => void;
}

export const CreatePlantEventModalContainer: React.FC<CreatePlantEventModalContainerProps> = ({
  open,
  plantId,
  defaultDate,
  onClose,
  onSuccess,
}) => {
  const { createPlantNestEventFromLegacyForm, isCreating } =
    useCreatePlantNestEventFromLegacyForm();

  const handleSubmit = async (values: ICreatePlantEventFormValues) => {
    await createPlantNestEventFromLegacyForm({
      plantId,
      eventDate: values.eventDate.toISOString(),
      type: values.type,
    });

    onSuccess?.();
  };

  return (
    <CreatePlantEventModal
      open={open}
      plantId={plantId}
      defaultDate={defaultDate}
      onClose={onClose}
      onSubmit={handleSubmit}
      onSuccess={onSuccess}
      isLoading={isCreating}
    />
  );
};
