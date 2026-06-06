import { observer } from "mobx-react-lite";
import React, { useEffect, useRef } from "react";

import type { UxCreateBatchItem, UxCreateBatchPlantEditorArgs } from "@growing/ui";
import { Alert, Form } from "antd";

import {
  PLANT_CREATED_NAME_FIELD_ID,
  PLANT_CREATED_PRODUCT_FIELD_ID,
  PLANT_CREATED_PROFILE_KEY,
} from "@/core/constants/plantCreatedRegistry";
import { useRegistryProfileForm } from "@/core/hooks";
import { PlantCreatedPlantFields } from "@/modules/Plants/components/PlantCreatedPlantFields";
import {
  applyRegistryFieldInputs,
  hydratePlantCreatedRegistryFromBatchItem,
  PLANT_CREATED_BATCH_REGISTRY_FIELD_IDS,
  syncBatchItemFromRegistryInputs,
} from "@/modules/Plants/utils/plantCreatedRegistrySync";

export type PlantCreatedBatchItemEditorProps = UxCreateBatchPlantEditorArgs;

export const PlantCreatedBatchItemEditor: React.FC<PlantCreatedBatchItemEditorProps> = observer(
  ({
    item,
    loading,
    updateItem,
    onOpenPicker,
    productCardLabels,
    productContentLabels = [],
    enabled,
    registerPersistHandler,
  }) => {
    const sessionScope = `batch-item:${item.id}`;
    const {
      profile,
      formFields,
      fieldInputs,
      setFieldValue,
      isLoading: isProfileLoading,
      isReady: isProfileReady,
      profileError,
    } = useRegistryProfileForm({
      profileKey: PLANT_CREATED_PROFILE_KEY,
      enabled,
      sessionScope,
    });

    const hydratedItemIdRef = useRef<string | null>(null);

    useEffect(() => {
      if (!enabled || isProfileLoading || hydratedItemIdRef.current === item.id) {
        return;
      }
      hydratedItemIdRef.current = item.id;
      const hydrated = hydratePlantCreatedRegistryFromBatchItem(item);
      applyRegistryFieldInputs(
        setFieldValue,
        PLANT_CREATED_BATCH_REGISTRY_FIELD_IDS,
        hydrated,
        formFields,
      );
    }, [enabled, formFields, isProfileLoading, item, item.id, setFieldValue]);

    useEffect(() => {
      const trimmed = item.name.trim();
      if (!trimmed) {
        return;
      }
      setFieldValue(PLANT_CREATED_NAME_FIELD_ID, { value: trimmed });
    }, [item.name, setFieldValue]);

    useEffect(() => {
      if (!item.productId.trim()) {
        return;
      }
      setFieldValue(PLANT_CREATED_PRODUCT_FIELD_ID, { value: item.productId.trim() });
    }, [item.productId, setFieldValue]);

    useEffect(() => {
      registerPersistHandler(() => syncBatchItemFromRegistryInputs(fieldInputs));
    }, [fieldInputs, registerPersistHandler]);

    return (
      <>
        {!isProfileReady && !isProfileLoading ? (
          <Alert
            type="warning"
            showIcon
            style={{ marginBottom: 12 }}
            message="Профиль plant.created.v1 недоступен"
            description={
              profileError
                ? `${profileError}. Форма в fallback-режиме.`
                : "Запустите seed registry в backend_nest. Форма в fallback-режиме."
            }
          />
        ) : null}

        {profile?.description ? (
          <Alert
            type="info"
            showIcon
            style={{ marginBottom: 12 }}
            message={profile.description}
          />
        ) : null}

        <Form layout="vertical" size="small" style={{ marginTop: 6 }}>
          <PlantCreatedPlantFields
            enabled={enabled}
            disabled={loading || isProfileLoading}
            sessionScope={sessionScope}
            plantName={item.name}
            onPlantNameChange={name => updateItem({ name })}
            productLabel={item.productLabel}
            productAvatarUrl={item.productAvatarUrl}
            productSubtitle={item.productSubtitle}
            productContentLabels={productContentLabels}
            productCardLabels={productCardLabels}
            onChooseProduct={onOpenPicker}
            onClearProduct={() =>
              updateItem({
                productId: "",
                productLabel: "",
                productAvatarUrl: "",
                productSubtitle: "",
              })
            }
          />
        </Form>
      </>
    );
  },
);
