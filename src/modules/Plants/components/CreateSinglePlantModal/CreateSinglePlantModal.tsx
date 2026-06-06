import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";

import { UxProductsModalPresentation } from "@growing/ui";
import { Alert, Button, Flex, Form, Modal, Typography, message } from "antd";

import {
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
import { PlantCreatedPlantFields } from "@/modules/Plants/components/PlantCreatedPlantFields";
import {
  PlantCreatedGroupCard,
  PlantCreatedPlacementFields,
} from "@/modules/Plants/components/PlantCreatedSetupFields";
import { usePlantCatalogPicker } from "@/modules/Plants/hooks/usePlantCatalogPicker";
import {
  createPlantWithCreatedEvent,
  mapPreviewErrorsToRegistryErrors,
} from "@/modules/Plants/utils/plantCreatedSubmit";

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

function describePlantCreatedProfileError(error: string | null | undefined): string {
  if (!error) {
    return "Запустите seed registry в backend_nest и убедитесь, что backend на :3001 доступен. Форма работает в fallback-режиме.";
  }
  if (/Unauthorized|UNAUTHENTICATED|Сессия истекла/i.test(error)) {
    return "Сессия истекла или токен недействителен — выйдите и войдите снова, затем откройте модалку. Форма в fallback-режиме.";
  }
  if (/not found/i.test(error)) {
    return "Профиль не найден в БД — выполните npm run db:seed:registry:fieldspec в backend_nest. Форма в fallback-режиме.";
  }
  return `${error} Форма в fallback-режиме.`;
}

export const CreateSinglePlantModal: React.FC<CreateSinglePlantModalProps> = observer(
  ({ open, onClose, onSuccess }) => {
    const store = useRootMstStore();
    const [entityForm, setEntityForm] = useState<TEntityForm>(emptyEntityForm);
    const [plantName, setPlantName] = useState("");
    const [loading, setLoading] = useState(false);
    const [pickerOpen, setPickerOpen] = useState(false);
    const { options: diaryOptions } = useDiaryPickerOptions();
    const { plantGroups } = usePlantGroups();
    const { productsModalConfig, productCardLabels, catalogProducts } = usePlantCatalogPicker(open);

    const {
      profile,
      setFieldValue,
      applyValidationErrors,
      isLoading: isProfileLoading,
      isReady: isProfileReady,
      profileError,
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
        const result = await createPlantWithCreatedEvent(store, {
          name,
          diaryId: entityForm.diaryId.trim() || undefined,
          groupId: entityForm.groupId.trim() || undefined,
        });

        if (result.previewErrors.length > 0) {
          applyValidationErrors(mapPreviewErrorsToRegistryErrors(result.previewErrors));
          message.warning(
            `Проверьте поля формы: ${result.previewErrors[0]?.message ?? "ошибка валидации"}`,
          );
          return;
        }

        if (!result.eventRecorded) {
          message.warning("Растение создано, но стартовое событие не записано");
        } else {
          message.success("Растение создано, стартовое событие записано");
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
              description={describePlantCreatedProfileError(profileError)}
            />
          ) : null}

          <Form layout="vertical" size="small" style={{ marginTop: 6 }}>
            <PlantCreatedPlantFields
              enabled={open}
              disabled={loading}
              plantName={plantName}
              onPlantNameChange={setPlantName}
              productLabel={entityForm.productLabel}
              productAvatarUrl={entityForm.productAvatarUrl}
              productSubtitle={entityForm.productSubtitle}
              productContentLabels={entityForm.productContentLabels}
              productCardLabels={productCardLabels}
              onChooseProduct={() => setPickerOpen(true)}
              onClearProduct={() =>
                patchEntity({
                  productId: "",
                  productLabel: "",
                  productAvatarUrl: "",
                  productSubtitle: "",
                  productContentLabels: [],
                })
              }
            />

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
