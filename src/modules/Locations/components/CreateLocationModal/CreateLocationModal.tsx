import { useCallback } from "react";

import { Button, Modal } from "antd";
import { techOrganicSpacing } from "@growing/ui";

import { LocationFormCompact, buildCompactLocationSpecs } from "../LocationForm";
import type { ILocationFormCompactValues } from "../LocationForm";

import styles from "./CreateLocationModal.module.scss";

import { useAppRouter, useCreateLocation } from "@/core/hooks";

export type CreateLocationModalProps = {
  open: boolean;
  onClose: () => void;
};

const modalStyles = {
  content: {
    display: "flex",
    flexDirection: "column" as const,
    maxHeight: "calc(100vh - 48px)",
    overflow: "hidden",
  },
  header: {
    flex: "0 0 auto",
    marginBottom: 0,
  },
  body: {
    paddingTop: techOrganicSpacing.xs,
    paddingRight: techOrganicSpacing.md,
    flex: "1 1 auto",
    minHeight: 0,
    maxHeight: "calc(100vh - 180px)",
    overflowX: "hidden" as const,
    overflowY: "auto" as const,
    maxWidth: "100%",
    scrollbarGutter: "stable" as const,
  },
};

export const CreateLocationModal: React.FC<CreateLocationModalProps> = ({ open, onClose }) => {
  const { goToCreateLocationPage } = useAppRouter();

  const handleSuccess = useCallback(() => {
    onClose();
  }, [onClose]);

  const { createLocation, isCreating } = useCreateLocation({
    onSuccess: handleSuccess,
  });

  const handleSubmit = useCallback(
    async (values: ILocationFormCompactValues) => {
      await createLocation({
        name: values.name,
        status: "active",
        locationType: values.locationType!,
        environment: values.environment,
        specs: buildCompactLocationSpecs(
          values.environment,
          values.dimensions,
          values.product?.id,
          values.lamps,
          values.airFilters,
          values.ventilationFans
        ),
      });
    },
    [createLocation]
  );

  const handleOpenExtendedForm = useCallback(() => {
    onClose();
    goToCreateLocationPage();
  }, [goToCreateLocationPage, onClose]);

  return (
    <Modal
      open={open}
      title="Новая локация"
      onCancel={onClose}
      footer={null}
      width={440}
      centered
      destroyOnClose
      maskClosable
      styles={modalStyles}
    >
      {open ? (
        <div style={{ minWidth: 0, maxWidth: "100%" }}>
          <LocationFormCompact isLoading={isCreating} onSubmit={handleSubmit} />
          <Button
            type="link"
            block
            disabled={isCreating}
            onClick={handleOpenExtendedForm}
            className={styles.extendedFormLink}
          >
            Расширенная форма →
          </Button>
        </div>
      ) : null}
    </Modal>
  );
};
