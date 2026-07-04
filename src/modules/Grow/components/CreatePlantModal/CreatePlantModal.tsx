import { useCallback, useState } from "react";

import { ConfigProvider, Form, Input, Modal, Segmented, Select, message } from "antd";
import { techOrganicSpacing, UxFormField } from "@growing/ui";

import { getEnvironmentLabel } from "@/core/constants/locationDisplayLabels";
import { useAppRouter, useLocations } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";
import { inferLocationTypeFromEnvironment } from "@/core/utils/cultivationUnitMappingUtils";
import { mapLocationFormToMstCreateInput } from "@/core/utils/locationMappingUtils";
import {
  GrowLocationMacroPicker,
  getGrowLocationMacro,
} from "@/modules/Grow/components/GrowLocationMacroPicker";
import {
  buildCompactLocationSpecs,
  LocationCompactDimensionsFields,
  type LocationCompactDimensions,
} from "@/modules/Locations/components/LocationForm";

import type { ELocationSubType, ELocationType } from "@/interfaces";

export type CreatePlantModalProps = {
  open: boolean;
  onClose: () => void;
};

type LocationMode = "existing" | "new";

type CreatePlantFormValues = {
  name: string;
  locationMode: LocationMode;
  locationId?: string;
  newLocationName?: string;
  environment?: ELocationSubType;
  locationType?: ELocationType;
  dimensions?: LocationCompactDimensions;
};

const modalBodyStyle = {
  paddingTop: techOrganicSpacing.xs,
  overflowX: "hidden" as const,
  overflowY: "auto" as const,
  maxWidth: "100%",
};

const compactFormTheme = {
  components: {
    Form: {
      itemMarginBottom: 12,
      labelFontSize: 12,
      verticalLabelPadding: "0 0 4px",
    },
    Input: {
      controlHeight: 32,
      paddingBlock: 4,
      paddingInline: 11,
    },
    Select: {
      controlHeight: 32,
    },
    Segmented: {
      controlHeight: 28,
    },
  },
};

export function CreatePlantModal({ open, onClose }: CreatePlantModalProps) {
  const [form] = Form.useForm<CreatePlantFormValues>();
  const store = useRootMstStore();
  const { locations } = useLocations();
  const { goToGrowPlantPage } = useAppRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const locationMode = Form.useWatch("locationMode", form) ?? "new";
  const environment = Form.useWatch("environment", form);

  const handleClose = useCallback(() => {
    form.resetFields();
    onClose();
  }, [form, onClose]);

  const handleSubmit = useCallback(async () => {
    const values = await form.validateFields();
    const name = values.name.trim();
    if (!name) {
      message.error("Укажите название растения");
      return;
    }

    setIsSubmitting(true);
    try {
      let locationId = values.locationId;

      if (values.locationMode === "new") {
        if (!values.environment) {
          message.error("Выберите тип места");
          return;
        }
        const locationName =
          values.newLocationName?.trim() || getEnvironmentLabel(values.environment) || "Локация";
        const macro = getGrowLocationMacro(values.environment);
        const locationType =
          macro?.locationType ?? inferLocationTypeFromEnvironment(values.environment);
        const createdLocation = await store.createLocation(
          mapLocationFormToMstCreateInput({
            name: locationName,
            status: "active",
            locationType,
            environment: values.environment,
            specs: buildCompactLocationSpecs(values.environment, values.dimensions),
          })
        );
        locationId = createdLocation.id;
      }

      const created = await store.createPlant({
        name,
        locationId: locationId || undefined,
      });
      message.success("Растение добавлено");
      handleClose();
      if (created?.id) {
        goToGrowPlantPage(created.id);
      }
    } catch (error) {
      console.error("Failed to create plant:", error);
      message.error("Не удалось добавить растение");
    } finally {
      setIsSubmitting(false);
    }
  }, [form, goToGrowPlantPage, handleClose, store]);

  return (
    <Modal
      open={open}
      title="Новое растение"
      okText="Добавить"
      cancelText="Отмена"
      confirmLoading={isSubmitting}
      onCancel={handleClose}
      onOk={() => void handleSubmit()}
      destroyOnClose
      centered
      width={400}
      styles={{ body: modalBodyStyle, content: { overflow: "hidden" } }}
    >
      {open ? (
        <ConfigProvider theme={compactFormTheme}>
          <div style={{ minWidth: 0, maxWidth: "100%", overflow: "hidden" }}>
            <Form
              form={form}
              layout="vertical"
              size="small"
              initialValues={{ locationMode: "new" as LocationMode }}
              onValuesChange={(changed, all) => {
                if ("environment" in changed) {
                  form.setFieldValue("dimensions", undefined);
                  if (changed.environment) {
                    const macro = getGrowLocationMacro(changed.environment);
                    form.setFieldValue("locationType", macro?.locationType);
                    const currentName = all.newLocationName as string | undefined;
                    if (!currentName?.trim()) {
                      form.setFieldValue(
                        "newLocationName",
                        getEnvironmentLabel(changed.environment) ?? ""
                      );
                    }
                  }
                }
              }}
            >
              <UxFormField
                name="name"
                label="Название"
                rules={[{ required: true, message: "Укажите название" }]}
              >
                <Input placeholder="Томаты" autoFocus className="small-placeholder" />
              </UxFormField>

              <UxFormField name="locationMode" label="Локация">
                <Segmented
                  block
                  options={[
                    { label: "Новая", value: "new" },
                    { label: "Из списка", value: "existing" },
                  ]}
                />
              </UxFormField>

              {locationMode === "existing" ? (
                <Form.Item name="locationId" style={{ marginBottom: 0 }}>
                  <Select
                    allowClear
                    showSearch
                    placeholder="Выберите локацию"
                    optionFilterProp="label"
                    options={locations.map(location => ({
                      value: location.id,
                      label: location.name,
                    }))}
                  />
                </Form.Item>
              ) : (
                <>
                  <UxFormField
                    name="environment"
                    label="Популярные"
                    rules={[{ required: true, message: "Выберите тип" }]}
                  >
                    <GrowLocationMacroPicker disabled={isSubmitting} />
                  </UxFormField>
                  <UxFormField
                    name="newLocationName"
                    label="Название места"
                  >
                    <Input placeholder="Например: Гроубокс 120" />
                  </UxFormField>
                  {environment ? (
                    <Form.Item name="dimensions" style={{ marginBottom: 0 }}>
                      <LocationCompactDimensionsFields
                        environment={environment}
                        disabled={isSubmitting}
                      />
                    </Form.Item>
                  ) : null}
                </>
              )}
            </Form>
          </div>
        </ConfigProvider>
      ) : null}
    </Modal>
  );
}
