import { useCallback, useEffect, useState } from "react";

import { observer } from "mobx-react-lite";

import type { RegistryValuesBuildError } from "@growing/contracts";
import { Modal, Select, Spin, message } from "antd";
import {
  UxGrowThemeProvider,
  UxObservationFormPanel,
  UxRegistryProfileValuesForm,
} from "@growing/ui";

import { usePlants, useRegistryProfileForm } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";
import {
  GROW_OBSERVATION_PROFILE_KEY,
  resolveGrowRegistryActionPath,
} from "@/modules/Grow/constants/growRegistryProfiles";

export type CreateObservationModalProps = {
  open: boolean;
  onClose: () => void;
};

export const CreateObservationModal = observer(function CreateObservationModal({
  open,
  onClose,
}: CreateObservationModalProps) {
  const store = useRootMstStore();
  const { plants } = usePlants();
  const [plantId, setPlantId] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }
    if (store.uiModals.observationPresetPlantId) {
      setPlantId(store.uiModals.observationPresetPlantId);
    }
  }, [open, store.uiModals.observationPresetPlantId]);

  const {
    formFields,
    fieldInputs,
    fieldErrors,
    setFieldValue,
    applyValidationErrors,
    buildPreviewPayload,
    isLoading,
    isReady,
    profileError,
  } = useRegistryProfileForm({
    profileKey: GROW_OBSERVATION_PROFILE_KEY,
    entity: "Plant",
    enabled: open,
    sessionScope: "grow-quick-observation",
  });

  const handleClose = useCallback(() => {
    setPlantId(undefined);
    onClose();
  }, [onClose]);

  const handleSubmit = useCallback(async () => {
    if (!plantId) {
      message.error("Выберите растение");
      return;
    }

    const actionPath = resolveGrowRegistryActionPath(GROW_OBSERVATION_PROFILE_KEY);
    if (!actionPath) {
      message.error("Не настроен action path для наблюдения");
      return;
    }

    setIsSubmitting(true);
    try {
      const preview = await buildPreviewPayload();
      if (preview.errors.length > 0) {
        applyValidationErrors(
          preview.errors.map(error => ({
            fieldId: error.fieldId ?? "",
            code: error.code,
            message: error.message,
          })) as RegistryValuesBuildError[],
        );
        message.error("Проверьте поля формы");
        return;
      }

      await store.createNestPlantEvent({
        plantId,
        actionPath,
        payloadJson: JSON.stringify(preview.payload ?? {}),
      });
      message.success("Наблюдение записано");
      handleClose();
    } catch (error) {
      console.error("Failed to create observation event:", error);
      message.error("Не удалось записать наблюдение");
    } finally {
      setIsSubmitting(false);
    }
  }, [applyValidationErrors, buildPreviewPayload, handleClose, plantId, store]);

  return (
    <Modal
      open={open}
      title="Записать наблюдение"
      okText="Сохранить"
      cancelText="Отмена"
      confirmLoading={isSubmitting}
      onCancel={handleClose}
      onOk={() => void handleSubmit()}
      destroyOnClose
      centered
      width={640}
    >
      {open ? (
        <UxGrowThemeProvider>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 8 }}>
            <div>
              <label style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>Растение</label>
              <Select
                showSearch
                placeholder="Выберите растение"
                value={plantId}
                onChange={setPlantId}
                optionFilterProp="label"
                style={{ width: "100%" }}
                options={plants.map(plant => ({
                  value: plant.id,
                  label: plant.title ?? plant.id,
                }))}
              />
            </div>

            {profileError ? (
              <p style={{ color: "#ba1a1a", margin: 0 }}>{profileError}</p>
            ) : null}

            {isLoading && !isReady ? (
              <div style={{ display: "flex", justifyContent: "center", padding: 24 }}>
                <Spin />
              </div>
            ) : (
              <UxObservationFormPanel
                title="Климатическое наблюдение"
                description="Температура, влажность и другие параметры среды."
              >
                <UxRegistryProfileValuesForm
                  fields={formFields}
                  values={fieldInputs}
                  fieldErrors={fieldErrors}
                  onChange={setFieldValue}
                  disabled={isSubmitting || !plantId}
                />
              </UxObservationFormPanel>
            )}
          </div>
        </UxGrowThemeProvider>
      ) : null}
    </Modal>
  );
});
