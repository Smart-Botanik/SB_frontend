import { useCallback, useEffect, useMemo } from "react";

import type { RegistryFieldInputValue, RegistryValuesBuildError } from "@growing/contracts";
import { registryProfileFormSessionKey } from "@growing/mst-models";

import type { UxRegistryProfileFieldRow } from "@growing/ui";

import { useRootMstStore } from "@/core/store-mst/provider";

type UseRegistryProfileFormOptions = {
  profileKey: string;
  entity?: string;
  enabled?: boolean;
};

/** Registry profile form state in MST + normalized preview before mutation. Consumer: `observer()`. */
export const useRegistryProfileForm = ({
  profileKey,
  entity = "Plant",
  enabled = true,
}: UseRegistryProfileFormOptions) => {
  const store = useRootMstStore();
  const sessionKey = registryProfileFormSessionKey(entity, profileKey);

  useEffect(() => {
    if (!enabled || !profileKey.trim()) {
      return;
    }

    void (async () => {
      await store.auth.ensureSession();
      await store.initRegistryProfileFormSession({ entity, profileKey });
    })();
  }, [enabled, entity, profileKey, store]);

  const view = store.registryProfileFormView(sessionKey);

  const formFields = useMemo(
    (): UxRegistryProfileFieldRow[] => view.formFields,
    [view.formFields],
  );

  const applyValidationErrors = useCallback(
    (errors: RegistryValuesBuildError[]) => {
      store.applyRegistryProfileFormFieldErrors(sessionKey, errors);
    },
    [sessionKey, store],
  );

  const clearFieldErrors = useCallback(() => {
    store.clearRegistryProfileFormFieldErrors(sessionKey);
  }, [sessionKey, store]);

  const setFieldValue = useCallback(
    (fieldId: string, next: RegistryFieldInputValue) => {
      store.setRegistryProfileFormFieldInput(sessionKey, fieldId, next);
    },
    [sessionKey, store],
  );

  const buildPreviewPayload = useCallback(async (): Promise<{
    payload: Record<string, unknown>;
    errors: Array<{ fieldId?: string | null; code: string; message: string }>;
  }> => {
    const preview = await store.buildRegistryProfileFormPreview(sessionKey);
    return {
      payload: preview.payload ?? {},
      errors: preview.errors ?? [],
    };
  }, [sessionKey, store]);

  return {
    profile: view.profile,
    formFields,
    numericFields: view.numericFields,
    fieldInputs: view.fieldInputs,
    fieldErrors: view.fieldErrors,
    setFieldValue,
    applyValidationErrors,
    clearFieldErrors,
    buildPreviewPayload,
    isLoading: view.isLoading,
    isReady: view.isReady,
    isPreviewLoading: view.session?.isPreviewLoading ?? false,
  };
};
