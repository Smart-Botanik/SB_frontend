import { useCallback, useEffect, useState } from "react";

import { observer } from "mobx-react-lite";

import type { RegistryValuesBuildError } from "@growing/contracts";
import { ConfigProvider, Form, Modal, Select, Spin, Typography, message } from "antd";
import {
  UxGrowThemeProvider,
  UxRegistryProfileValuesForm,
  techOrganicSpacing,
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

const compactFormTheme = {
  components: {
    Form: {
      itemMarginBottom: 12,
      labelFontSize: 12,
      verticalLabelPadding: "0 0 4px",
    },
    Select: {
      controlHeight: 32,
    },
  },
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
      width={520}
      styles={{
        header: { flex: "0 0 auto", marginBottom: 0 },
        body: {
          paddingTop: techOrganicSpacing.xs,
          maxHeight: "calc(100vh - 220px)",
          overflowY: "auto",
        },
      }}
    >
      {open ? (
        <ConfigProvider theme={compactFormTheme}>
          <UxGrowThemeProvider>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: techOrganicSpacing.sm,
                flex: "0 0 auto",
              }}
            >
              <Typography.Text type="secondary" style={{ fontSize: 12, margin: 0 }}>
                Температура, влажность и другие параметры среды.
              </Typography.Text>

              <Form layout="vertical" size="small">
                <Form.Item label="Растение" style={{ marginBottom: techOrganicSpacing.sm }}>
                  <Select
                    showSearch
                    placeholder="Выберите растение"
                    value={plantId}
                    onChange={setPlantId}
                    optionFilterProp="label"
                    options={plants.map(plant => ({
                      value: plant.id,
                      label: plant.title ?? plant.id,
                    }))}
                  />
                </Form.Item>
              </Form>

              {profileError ? (
                <Typography.Text type="danger" style={{ fontSize: 12 }}>
                  {profileError}
                </Typography.Text>
              ) : null}

              {isLoading && !isReady ? (
                <div style={{ display: "flex", justifyContent: "center", padding: techOrganicSpacing.lg }}>
                  <Spin />
                </div>
              ) : (
                <UxRegistryProfileValuesForm
                  fields={formFields}
                  values={fieldInputs}
                  fieldErrors={fieldErrors}
                  onChange={setFieldValue}
                  disabled={isSubmitting || !plantId}
                  showFieldIds={false}
                  showFieldMetaTags={false}
                />
              )}
            </div>
          </UxGrowThemeProvider>
        </ConfigProvider>
      ) : null}
    </Modal>
  );
});
