import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";

import {
  buildNormalizedValuesJson,
  createDefaultFieldInput,
  type RegistryFieldInputValue,
} from "@growing/contracts";
import {
  UxProductsModalPresentation,
  UxSelectedProductCard,
} from "@growing/ui";
import { Alert, Button, Card, Flex, Form, Input, Modal, Select, Typography, message } from "antd";

import {
  PLANT_CREATED_ACTION_PATH,
  PLANT_CREATED_NAME_FIELD_ID,
  PLANT_CREATED_PRODUCT_FIELD_ID,
  PLANT_CREATED_PROFILE_KEY,
} from "@/core/constants/plantCreatedRegistry";
import { PLANT_VARIETY_PICKER_LABELS } from "@/core/constants/plantVarietyPickerLabels";
import {
  formatPlantProductContentLabels,
  formatPlantProductSelectionSubtitle,
} from "@/modules/Modals/organisms/loaders";
import { useDiaryPickerOptions, usePlantGroups, useRegistryProfileForm } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";
import {
  PlantCreatedDatePeriodFields,
  PlantCreatedGroupCard,
  PlantCreatedPlacementFields,
  PlantCreatedPotBedFields,
} from "@/modules/Plants/components/PlantCreatedSetupFields";
import { usePlantCatalogPicker } from "@/modules/Plants/hooks/usePlantCatalogPicker";

export type CreateSinglePlantModalProps = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
};

type TEntityForm = {
  diaryId: string;
  groupId: string;
  productId: string;
  productLabel: string;
  productAvatarUrl: string;
  productSubtitle: string;
  productContentLabels: string[];
};

const emptyEntityForm = (): TEntityForm => ({
  diaryId: "",
  groupId: "",
  productId: "",
  productLabel: "",
  productAvatarUrl: "",
  productSubtitle: "",
  productContentLabels: [],
});

const PLANT_NAME_FIELD_ID = PLANT_CREATED_NAME_FIELD_ID;
const COMPACT_FORM_ITEM_STYLE = { marginBottom: 8 };
const FORM_CARD_STYLE = {
  boxShadow: "0 4px 14px rgba(15, 23, 42, 0.08)",
  borderColor: "#eef2f7",
};

export const CreateSinglePlantModal: React.FC<CreateSinglePlantModalProps> = observer(
  ({ open, onClose, onSuccess }) => {
    const store = useRootMstStore();
    const [entityForm, setEntityForm] = useState<TEntityForm>(emptyEntityForm);
    const [plantName, setPlantName] = useState("");
    const [loading, setLoading] = useState(false);
    const [pickerOpen, setPickerOpen] = useState(false);
    const { options: diaryOptions } = useDiaryPickerOptions();
    const { plantGroups } = usePlantGroups();
    const {
      productsModalConfig,
      productCardLabels,
      catalogProducts,
      taxonomyCropKind,
      setTaxonomyCropKind,
      taxonomyVariantIds,
      setTaxonomyVariantIds,
      taxonomyCropOptions,
      taxonomyVariantOptions,
    } = usePlantCatalogPicker(open);

    const {
      profile,
      formFields,
      fieldInputs,
      fieldErrors,
      setFieldValue,
      buildPreviewPayload,
      applyValidationErrors,
      isLoading: isProfileLoading,
      isReady: isProfileReady,
    } = useRegistryProfileForm({
      profileKey: PLANT_CREATED_PROFILE_KEY,
      enabled: open,
    });

    useEffect(() => {
      if (!open) {
        setEntityForm(emptyEntityForm());
        setPlantName("");
        setPickerOpen(false);
      }
    }, [open]);

    useEffect(() => {
      const trimmed = plantName.trim();
      if (!trimmed) {
        return;
      }
      setFieldValue(PLANT_NAME_FIELD_ID, { value: trimmed });
    }, [plantName, setFieldValue]);

    useEffect(() => {
      if (!entityForm.productId) {
        return;
      }
      setFieldValue(PLANT_CREATED_PRODUCT_FIELD_ID, {
        value: entityForm.productId,
      });
    }, [entityForm.productId, setFieldValue]);

    const patchEntity = (patch: Partial<TEntityForm>) =>
      setEntityForm(prev => ({ ...prev, ...patch }));

    const handleSubmit = async () => {
      const name = plantName.trim();

      if (name.length < 2) {
        message.error("Укажите название растения (минимум 2 символа).");
        return;
      }

      setLoading(true);
      try {
        const created = await store.createPlant({
          name,
          diaryId: entityForm.diaryId.trim() || undefined,
          groupId: entityForm.groupId.trim() || undefined,
        });

        let payload: Record<string, unknown> = { name };
        let previewErrors: Array<{ message: string }> = [];

        if (isProfileReady) {
          const preview = await buildPreviewPayload();
          previewErrors = preview.errors;
          if (preview.errors.length > 0) {
            applyValidationErrors(
              preview.errors.flatMap(error =>
                error.fieldId
                  ? [
                      {
                        fieldId: error.fieldId,
                        code: error.code as import("@growing/contracts").RegistryValuesBuildError["code"],
                        message: error.message,
                      },
                    ]
                  : [],
              ),
            );
          }
          if (preview.errors.length === 0) {
            payload = preview.payload;
          }
        } else if (formFields.length > 0) {
          const fallback = buildNormalizedValuesJson(
            formFields.map(field => ({
              field: {
                fieldId: field.fieldId,
                valueType: field.valueType,
                unit: field.unit,
                fieldPatternKey: field.fieldPatternKey,
                formatJson: field.formatJson,
                constraintsJson: field.constraintsJson,
              },
              pattern: field.pattern,
              input: fieldInputs[field.fieldId] ?? createDefaultFieldInput(field),
              required: field.required,
            })),
          );
          payload = Object.fromEntries(
            Object.entries(fallback.valuesJson).filter(([, v]) => v != null && v !== ""),
          );
        }

        if (previewErrors.length > 0) {
          message.warning(
            `Растение создано, но payload не прошёл preview: ${previewErrors[0]?.message ?? "ошибка"}`,
          );
        } else {
          try {
            await store.createNestPlantEvent({
              plantId: created.id,
              actionPath: PLANT_CREATED_ACTION_PATH,
              payloadJson: JSON.stringify(payload),
            });
            message.success("Растение создано, стартовое событие записано");
          } catch (eventError) {
            console.error(eventError);
            message.warning("Растение создано, но стартовое событие не записано");
          }
        }

        await store.fetchPlants(undefined, undefined, true);
        if (entityForm.groupId.trim()) {
          await store.fetchPlantGroups();
        }
        onSuccess?.();
        onClose();
      } catch (e) {
        console.error(e);
        message.error("Не удалось создать растение");
      } finally {
        setLoading(false);
      }
    };

    return (
      <>
        <Modal
          open={open}
          title={
            <Flex vertical gap={4}>
              <Typography.Title level={4} style={{ margin: 0 }}>
                Новое растение
              </Typography.Title>
              <Typography.Text type="secondary">
                {profile?.description ??
                  "Профиль plant.created.v1 — стартовые поля уходят в событие common.plant.created."}
              </Typography.Text>
            </Flex>
          }
          onCancel={onClose}
          width={640}
          centered
          destroyOnClose
          keyboard={!pickerOpen}
          maskClosable={!loading && !pickerOpen}
          footer={
            <Flex justify="end" gap={8}>
              <Button onClick={onClose} disabled={loading}>
                Отмена
              </Button>
              <Button type="primary" loading={loading} onClick={() => void handleSubmit()}>
                Создать
              </Button>
            </Flex>
          }
        >
          {isProfileLoading ? (
            <Typography.Text type="secondary">Загрузка профиля полей…</Typography.Text>
          ) : null}

          {!isProfileReady && !isProfileLoading ? (
            <Alert
              type="warning"
              showIcon
              style={{ marginBottom: 12 }}
              message="Профиль plant.created.v1 недоступен"
              description="Запустите seed registry в backend_nest. Форма работает в fallback-режиме."
            />
          ) : null}

          <Form layout="vertical" size="small" style={{ marginTop: 6 }}>
            <Card
              size="small"
              title="Параметры растения"
              styles={{ body: { padding: 12 } }}
              style={{ ...FORM_CARD_STYLE, marginBottom: 12 }}
            >
              <Form.Item label="Название" required style={COMPACT_FORM_ITEM_STYLE}>
                <Input
                  size="small"
                  id="plant-name-input"
                  name="name"
                  value={plantName}
                  placeholder="Название растения"
                  disabled={loading}
                  onChange={event => setPlantName(event.target.value)}
                />
              </Form.Item>

              <Typography.Text strong style={{ display: "block", marginTop: 2, marginBottom: 4 }}>
                {PLANT_VARIETY_PICKER_LABELS.sectionTitle}
              </Typography.Text>
              <Form.Item label="Культура" style={COMPACT_FORM_ITEM_STYLE}>
                <Select
                  allowClear
                  size="small"
                  placeholder="Сначала культура"
                  value={taxonomyCropKind ?? undefined}
                  options={taxonomyCropOptions}
                  onChange={value => {
                    setTaxonomyCropKind(value ?? null);
                    setTaxonomyVariantIds([]);
                  }}
                />
              </Form.Item>
              <Form.Item label="Подвид / тип" style={COMPACT_FORM_ITEM_STYLE}>
                <Select
                  mode="multiple"
                  allowClear
                  size="small"
                  disabled={!taxonomyCropKind}
                  placeholder="Затем подтег"
                  value={taxonomyVariantIds}
                  options={taxonomyVariantOptions}
                  onChange={setTaxonomyVariantIds}
                />
              </Form.Item>
              <Form.Item style={COMPACT_FORM_ITEM_STYLE}>
                <UxSelectedProductCard
                  labels={productCardLabels}
                  name={entityForm.productLabel}
                  subtitle={entityForm.productSubtitle || undefined}
                  contentLabels={
                    entityForm.productContentLabels.length > 0
                      ? entityForm.productContentLabels
                      : undefined
                  }
                  avatarUrl={entityForm.productAvatarUrl || undefined}
                  disabled={loading}
                  size="compact"
                  onChoose={() => setPickerOpen(true)}
                  onClear={() =>
                    patchEntity({
                      productId: "",
                      productLabel: "",
                      productAvatarUrl: "",
                      productSubtitle: "",
                      productContentLabels: [],
                    })
                  }
                />
              </Form.Item>

            </Card>

            <PlantCreatedGroupCard title="Дата посадки">
              <PlantCreatedDatePeriodFields
                formFields={formFields}
                fieldInputs={fieldInputs}
                fieldErrors={fieldErrors}
                disabled={loading || isProfileLoading}
                onChange={(fieldId, next) => setFieldValue(fieldId, next)}
              />
            </PlantCreatedGroupCard>

            <PlantCreatedGroupCard title="Горшок и грядка">
              <PlantCreatedPotBedFields
                formFields={formFields}
                fieldInputs={fieldInputs}
                fieldErrors={fieldErrors}
                disabled={loading || isProfileLoading}
                onChange={(fieldId, next) => setFieldValue(fieldId, next)}
              />
            </PlantCreatedGroupCard>

            <PlantCreatedGroupCard title="Дневник или группа">
              <PlantCreatedPlacementFields
                diaryId={entityForm.diaryId}
                groupId={entityForm.groupId}
                diaryOptions={diaryOptions}
                groupOptions={plantGroups.map(g => ({
                  value: g.id,
                  label: g.name ?? g.id,
                }))}
                disabled={loading}
                onDiaryChange={diaryId => patchEntity({ diaryId })}
                onGroupChange={groupId => patchEntity({ groupId })}
                onClear={() => patchEntity({ diaryId: "", groupId: "" })}
              />
            </PlantCreatedGroupCard>
          </Form>
        </Modal>

        <UxProductsModalPresentation
          open={pickerOpen}
          title={productsModalConfig.title ?? PLANT_VARIETY_PICKER_LABELS.modalTitle}
          brands={productsModalConfig.brands}
          products={productsModalConfig.products}
          isBrandsLoading={productsModalConfig.isBrandsLoading}
          isProductsLoading={productsModalConfig.isProductsLoading}
          canLoadMoreBrands={productsModalConfig.canLoadMoreBrands}
          canLoadMoreProducts={productsModalConfig.canLoadMoreProducts}
          onSearchChange={productsModalConfig.onSearchChange}
          onLoadMoreBrands={productsModalConfig.onLoadMoreBrands}
          onLoadMoreProducts={productsModalConfig.onLoadMoreProducts}
          onSelectBrand={productsModalConfig.onSelectBrand}
          onClose={() => setPickerOpen(false)}
          onSelectProduct={productId => {
            const product = catalogProducts.find(p => p.id === productId);
            if (!product) {
              return;
            }
            patchEntity({
              productId: product.id,
              productLabel: product.name,
              productAvatarUrl: product.avatar?.url ?? "",
              productSubtitle: formatPlantProductSelectionSubtitle(product),
              productContentLabels: formatPlantProductContentLabels(product),
            });
            setPickerOpen(false);
          }}
        />
      </>
    );
  },
);
