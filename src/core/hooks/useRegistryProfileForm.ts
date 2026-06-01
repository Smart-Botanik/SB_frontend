import { useEffect, useMemo, useState } from "react";

import {
  buildNormalizedValuesJson,
  createDefaultFieldInput,
  type RegistryFieldInputValue,
} from "@growing/contracts";

import type { UxRegistryProfileFieldRow } from "@growing/ui";

import {
  buildRegistryPreview,
  fetchRegistryFieldSpecs,
  type RegistryFieldSpecRow,
} from "@/core/api/registryProfilesApi";
import { useRegistryProfile } from "@/core/hooks/useRegistryProfile";

type UseRegistryProfileFormOptions = {
  profileKey: string;
  entity?: string;
  enabled?: boolean;
};

export const useRegistryProfileForm = ({
  profileKey,
  entity = "Plant",
  enabled = true,
}: UseRegistryProfileFormOptions) => {
  const { data: profile, isFetching: isProfileLoading } = useRegistryProfile(
    enabled ? profileKey : undefined,
  );
  const [fieldSpecs, setFieldSpecs] = useState<RegistryFieldSpecRow[]>([]);
  const [isSpecsLoading, setIsSpecsLoading] = useState(false);
  const [fieldInputs, setFieldInputs] = useState<Record<string, RegistryFieldInputValue>>({});

  useEffect(() => {
    if (!enabled || !profileKey) {
      return;
    }

    let cancelled = false;
    setIsSpecsLoading(true);
    void fetchRegistryFieldSpecs(entity)
      .then(rows => {
        if (!cancelled) {
          setFieldSpecs(rows);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFieldSpecs([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsSpecsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [enabled, entity, profileKey]);

  const fieldMap = useMemo(() => {
    const map = new Map<string, RegistryFieldSpecRow>();
    for (const field of fieldSpecs) {
      map.set(field.fieldId, field);
    }
    return map;
  }, [fieldSpecs]);

  const profileFieldIds = useMemo(() => {
    if (!profile?.fields?.length) {
      return [];
    }
    return [...profile.fields]
      .sort((a, b) => a.position - b.position)
      .map(f => f.fieldId);
  }, [profile]);

  useEffect(() => {
    if (!profileFieldIds.length) {
      return;
    }

    setFieldInputs(prev => {
      const next: Record<string, RegistryFieldInputValue> = {};
      for (const fieldId of profileFieldIds) {
        if (prev[fieldId]) {
          next[fieldId] = prev[fieldId];
          continue;
        }
        const field = fieldMap.get(fieldId);
        next[fieldId] = createDefaultFieldInput({
          fieldId,
          valueType: field?.valueType ?? "string",
          unit: field?.unit,
          fieldPatternKey: field?.fieldPatternKey,
        });
      }
      return next;
    });
  }, [fieldMap, profileFieldIds]);

  const formFields = useMemo((): UxRegistryProfileFieldRow[] => {
    return profileFieldIds.flatMap(fieldId => {
      const field = fieldMap.get(fieldId);
      if (!field) {
        return [];
      }
      const profileField = profile?.fields?.find(f => f.fieldId === fieldId);
      return [
        {
          fieldId: field.fieldId,
          label: field.label,
          valueType: field.valueType,
          semanticKind: field.semanticKind,
          unit: field.unit,
          fieldPatternKey: field.fieldPatternKey,
          formatJson: field.formatJson,
          constraintsJson: field.constraintsJson,
          required: profileField?.required ?? field.required ?? false,
          pattern: null,
        },
      ];
    });
  }, [fieldMap, profile?.fields, profileFieldIds]);

  const setFieldValue = (fieldId: string, next: RegistryFieldInputValue) => {
    setFieldInputs(prev => ({ ...prev, [fieldId]: next }));
  };

  const buildPreviewPayload = async (): Promise<{
    payload: Record<string, unknown>;
    errors: Array<{ fieldId?: string | null; code: string; message: string }>;
  }> => {
    const normalized = buildNormalizedValuesJson(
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

    if (normalized.errors.length > 0) {
      return { payload: {}, errors: normalized.errors };
    }

    return buildRegistryPreview({
      profileKey,
      valuesJson: normalized.valuesJson,
    });
  };

  return {
    profile,
    formFields,
    fieldInputs,
    setFieldValue,
    buildPreviewPayload,
    isLoading: isProfileLoading || isSpecsLoading,
    isReady: Boolean(profile && formFields.length > 0),
  };
};
