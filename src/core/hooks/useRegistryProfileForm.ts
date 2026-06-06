import { useCallback, useEffect } from "react";

import type { RegistryFieldInputValue, RegistryValuesBuildError } from "@growing/contracts";
import { registryProfileFormSessionKey } from "@growing/mst-models";
import { useObserver } from "mobx-react-lite";

import type { UxRegistryProfileFieldRow } from "@growing/ui";

import { useRootMstStore } from "@/core/store-mst/provider";

type UseRegistryProfileFormOptions = {
  profileKey: string;
  entity?: string;
  enabled?: boolean;
  /** Isolates form state when several drafts share one profile (e.g. batch plant editor). */
  sessionScope?: string;
};

/** Registry profile form state in MST + normalized preview before mutation. Consumer: `observer()`. */
export const useRegistryProfileForm = ({
  profileKey,
  entity = "Plant",
  enabled = true,
  sessionScope,
}: UseRegistryProfileFormOptions) => {
  const store = useRootMstStore();
  const sessionKey = registryProfileFormSessionKey(entity, profileKey, sessionScope);

  useEffect(() => {
    if (!enabled || !profileKey.trim()) {
      return;
    }

    void (async () => {
      await store.auth.ensureSession();
      if (!store.auth.isLoggedIn) {
        return;
      }
      await store.initRegistryProfileFormSession({ entity, profileKey, sessionScope });
    })();
  }, [enabled, entity, profileKey, sessionScope, store]);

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

  return useObserver(() => {
    const view = store.registryProfileFormView(sessionKey);
    const profileError =
      store.registryProfileDetailUi.key === profileKey
        ? store.registryProfileDetailUi.error
        : null;

    return {
      profile: view.profile,
      formFields: view.formFields as UxRegistryProfileFieldRow[],
      numericFields: view.numericFields,
      fieldInputs: view.fieldInputs,
      fieldErrors: view.fieldErrors,
      setFieldValue,
      applyValidationErrors,
      clearFieldErrors,
      buildPreviewPayload,
      isLoading: view.isLoading,
      isReady: view.isReady,
      profileError,
      isPreviewLoading: view.session?.isPreviewLoading ?? false,
    };
  });
};
