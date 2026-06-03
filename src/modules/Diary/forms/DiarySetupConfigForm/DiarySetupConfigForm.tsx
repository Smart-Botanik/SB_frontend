import React, { useCallback, useMemo } from "react";

import { observer } from "mobx-react-lite";

import { UxRegistryProfileValuesForm } from "@growing/ui";
import { Alert, Button, Form as AntdForm, message } from "antd";

import {
  DIARY_SETUP_CONFIG_ACTION_PATH,
  DIARY_SETUP_CONFIG_PROFILE_KEY,
} from "@/core/constants/diarySetupRegistry";
import { useCreateDiaryEvent, useRegistryProfileForm } from "@/core/hooks";

export interface DiarySetupConfigFormProps {
  diaryId: string;
  onSuccess?: () => void;
}

/** Событие настройки дневника: profile `diary.setup.config.v1` + registry controllers. */
export const DiarySetupConfigForm: React.FC<DiarySetupConfigFormProps> = observer(function DiarySetupConfigForm({
  diaryId,
  onSuccess,
}: DiarySetupConfigFormProps) {
  const { createDiaryEvent, isCreating } = useCreateDiaryEvent();

  const {
    formFields,
    fieldInputs,
    fieldErrors,
    setFieldValue,
    buildPreviewPayload,
    isLoading: isProfileLoading,
    isReady: isProfileReady,
  } = useRegistryProfileForm({
    profileKey: DIARY_SETUP_CONFIG_PROFILE_KEY,
    entity: "Diary",
    enabled: Boolean(diaryId),
  });

  const profileHint = useMemo(() => {
    if (isProfileLoading) {
      return "Загрузка профиля полей…";
    }
    if (!isProfileReady) {
      return "Профиль diary.setup.config.v1 недоступен — выполните seed registry в backend_nest.";
    }
    return null;
  }, [isProfileLoading, isProfileReady]);

  const handleSubmit = useCallback(async () => {
    if (!isProfileReady) {
      message.error("Профиль diary.setup.config.v1 недоступен. Запустите seed registry.");
      return;
    }

    try {
      const preview = await buildPreviewPayload();
      if (preview.errors.length > 0) {
        message.error("Проверьте значения полей");
        return;
      }

      await createDiaryEvent({
        diaryId,
        actionPath: DIARY_SETUP_CONFIG_ACTION_PATH,
        payloadJson: JSON.stringify(preview.payload),
      });
      message.success("Настройки дневника сохранены");
      onSuccess?.();
    } catch (error) {
      console.error(error);
      message.error("Не удалось сохранить настройки дневника");
    }
  }, [buildPreviewPayload, createDiaryEvent, diaryId, isProfileReady, onSuccess]);

  return (
    <div>
      {profileHint ? (
        <Alert
          type={isProfileReady ? "info" : "warning"}
          showIcon
          style={{ marginBottom: 16 }}
          message={profileHint}
        />
      ) : null}

      {isProfileReady ? (
        <UxRegistryProfileValuesForm
          fields={formFields}
          values={fieldInputs}
          fieldErrors={fieldErrors}
          disabled={isCreating}
          showFieldMetaTags={false}
          showFieldIds={false}
          onChange={(fieldId, next) => setFieldValue(fieldId, next)}
        />
      ) : null}

      <AntdForm.Item style={{ marginTop: 16, marginBottom: 0 }}>
        <Button
          type="primary"
          loading={isCreating}
          disabled={!isProfileReady || isProfileLoading}
          onClick={() => void handleSubmit()}
        >
          Сохранить настройки
        </Button>
      </AntdForm.Item>
    </div>
  );
});
