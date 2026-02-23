import React from "react";

import dayjs from "dayjs";

import { CreatePlantEventModal, type ICreatePlantEventFormValues } from "./CreatePlantEventModal";

import { useCreatePlantEventMutation } from "@/core/api";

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
  const [createPlantEvent, { isLoading }] = useCreatePlantEventMutation();

  const handleSubmit = async (values: ICreatePlantEventFormValues) => {
    await createPlantEvent({
      plantId,
      eventDate: values.eventDate.toISOString(),
      type: values.type,
      tagIds: values.tagIds?.length ? values.tagIds : undefined,
    }).unwrap();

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
      isLoading={isLoading}
    />
  );
};
