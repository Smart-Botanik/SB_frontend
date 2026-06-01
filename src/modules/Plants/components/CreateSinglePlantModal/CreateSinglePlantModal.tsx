import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";

import {
  buildNormalizedValuesJson,
  createDefaultFieldInput,
  type RegistryFieldInputValue,
} from "@growing/contracts";
import {
  UxProductsModalPresentation,
  UxRegistryProfileValuesForm,
  UxSelectedProductCard,
} from "@growing/ui";
import { Alert, Button, Divider, Flex, Form, Modal, Select, Typography, message } from "antd";

import {
  PLANT_CREATED_ACTION_PATH,
  PLANT_CREATED_PROFILE_KEY,
} from "@/core/constants/plantCreatedRegistry";
import { useDiaryPickerOptions, usePlantGroups, useRegistryProfileForm } from "@/core/hooks";
import { useRootMstStore } from "@/core/store-mst/provider";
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
};

const emptyEntityForm = (): TEntityForm => ({
  diaryId: "",
  groupId: "",
  productId: "",
  productLabel: "",
  productAvatarUrl: "",
  productSubtitle: "",
});

export const CreateSinglePlantModal: React.FC<CreateSinglePlantModalProps> = observer(
  ({ open, onClose, onSuccess }) => {
    const store = useRootMstStore();
    const [entityForm, setEntityForm] = useState<TEntityForm>(emptyEntityForm);
    const [loading, setLoading] = useState(false);
    const [pickerOpen, setPickerOpen] = useState(false);
    const { options: diaryOptions } = useDiaryPickerOptions();
    const { plantGroups } = usePlantGroups();
    const { productsModalConfig, productCardLabels } = usePlantCatalogPicker(open);

    const {
      profile,
      formFields,
      fieldInputs,
      setFieldValue,
      buildPreviewPayload,
      isLoading: isProfileLoading,
      isReady: isProfileReady,
    } = useRegistryProfileForm({
      profileKey: PLANT_CREATED_PROFILE_KEY,
      enabled: open,
    });

    useEffect(() => {
      if (!open) {
        setEntityForm(emptyEntityForm());
        setPickerOpen(false);
      }
    }, [open]);

    useEffect(() => {
      if (!entityForm.productId) {
        return;
      }
      setFieldValue("plant.created.product_id", {
        value: entityForm.productId,
      });
    }, [entityForm.productId, setFieldValue]);

    const patchEntity = (patch: Partial<TEntityForm>) =>
      setEntityForm(prev => ({ ...prev, ...patch }));

    const handleSubmit = async () => {
      const nameInput = fieldInputs["plant.created.name"]?.value;
      const name = typeof nameInput === "string" ? nameInput.trim() : String(nameInput ?? "").trim();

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

        void store.fetchPlants();
        if (entityForm.groupId.trim()) {
          void store.fetchPlantGroups();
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

          <Form layout="vertical" style={{ marginTop: 8 }}>
            {isProfileReady ? (
              <UxRegistryProfileValuesForm
                fields={formFields}
                values={fieldInputs}
                disabled={loading}
                onChange={(fieldId, next: RegistryFieldInputValue) => setFieldValue(fieldId, next)}
              />
            ) : null}

            <Divider style={{ margin: "12px 0" }} />

            <Typography.Text strong>Продукт (каталог)</Typography.Text>
            <Form.Item style={{ marginTop: 8 }}>
              <UxSelectedProductCard
                labels={productCardLabels}
                name={entityForm.productLabel}
                subtitle={entityForm.productSubtitle || undefined}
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
                  })
                }
              />
            </Form.Item>

            <Form.Item label="Дневник">
              <Select
                allowClear
                placeholder="Без дневника"
                value={entityForm.diaryId || undefined}
                disabled={loading}
                options={diaryOptions}
                onChange={v => patchEntity({ diaryId: v ?? "" })}
                style={{ width: "100%" }}
              />
            </Form.Item>

            <Form.Item label="Группа">
              <Select
                allowClear
                placeholder="Без группы"
                value={entityForm.groupId || undefined}
                disabled={loading}
                options={plantGroups.map(g => ({
                  value: g.id,
                  label: g.name ?? g.id,
                }))}
                onChange={v => patchEntity({ groupId: v ?? "" })}
                style={{ width: "100%" }}
              />
            </Form.Item>
          </Form>
        </Modal>

        <UxProductsModalPresentation
          open={pickerOpen}
          title={productsModalConfig.title ?? "Выбрать продукт"}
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
            const product = productsModalConfig.products.find(p => p.id === productId);
            if (!product) {
              return;
            }
            patchEntity({
              productId: product.id,
              productLabel: product.name,
              productAvatarUrl: product.avatarUrl ?? "",
              productSubtitle: product.subtitle ?? "",
            });
            setPickerOpen(false);
          }}
        />
      </>
    );
  },
);
