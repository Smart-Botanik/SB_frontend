import React, { useMemo, useState } from "react";

import type { UxCreateBatchSubmitPayload } from "@growing/ui";
import { UxCreateBatchModal } from "@growing/ui";
import { message } from "antd";

import { formatPlantProductSelectionSubtitle } from "@/modules/Modals/organisms/loaders";
import { useRootMstStore } from "@/core/store-mst/provider";
import { PlantCreatedBatchItemEditor } from "@/modules/Plants/components/PlantCreatedBatchItemEditor";
import { usePlantCatalogPicker } from "@/modules/Plants/hooks/usePlantCatalogPicker";
import { mapPlantToUxGroupInitialItem } from "@/modules/Plants/utils/plantGroupRead";
import { createPlantWithCreatedEvent } from "@/modules/Plants/utils/plantCreatedSubmit";

export type AddPlantsToGroupDiaryOption = { value: string; label: string };

export type AddPlantsToGroupEditingGroup = {
  id: string;
  name: string;
  diaryId?: string | null;
  plants: Array<{ id: string; name: string; createdAt: string; current?: unknown }>;
};

export type AddPlantsToGroupModalProps = {
  open: boolean;
  onClose: () => void;
  mode?: "create" | "edit";
  editingGroup?: AddPlantsToGroupEditingGroup | null;
  title?: string;
  diaryOptions: AddPlantsToGroupDiaryOption[];
  focusNewPlantOnOpen?: boolean;
  initialEditorSourcePlantId?: string | null;
  onMutationSuccess?: () => void;
};

export const AddPlantsToGroupModal: React.FC<AddPlantsToGroupModalProps> = ({
  open,
  onClose,
  mode = "create",
  editingGroup = null,
  title,
  diaryOptions,
  focusNewPlantOnOpen = false,
  initialEditorSourcePlantId = null,
  onMutationSuccess,
}) => {
  const store = useRootMstStore();
  const [loading, setLoading] = useState(false);
  const { productsModalConfig, productCardLabels, catalogProducts } = usePlantCatalogPicker(open);

  const formResetKey =
    mode === "edit" && editingGroup
      ? `${editingGroup.id}|${focusNewPlantOnOpen ? "1" : "0"}|${initialEditorSourcePlantId ?? ""}`
      : "create";

  const initialItems = useMemo(() => {
    if (mode !== "edit" || !editingGroup?.plants?.length) {
      return undefined;
    }
    return editingGroup.plants.map(mapPlantToUxGroupInitialItem);
  }, [mode, editingGroup?.id, editingGroup?.plants]);

  const diarySelect =
    diaryOptions.length > 0
      ? {
          label: "Дневник",
          placeholderOption: "Без дневника",
          options: diaryOptions,
        }
      : undefined;

  const createPlantsInGroup = async (
    items: UxCreateBatchSubmitPayload["items"],
    groupId: string,
    diaryForGroup: string | null,
  ) => {
    let eventWarnings = 0;

    for (const item of items) {
      const result = await createPlantWithCreatedEvent(store, {
        name: item.name.trim(),
        groupId,
        diaryId: diaryForGroup ?? undefined,
        sessionScope: `batch-item:${item.draftId}`,
      });

      if (!result.eventRecorded) {
        eventWarnings += 1;
      }
    }

    if (eventWarnings > 0) {
      message.warning(
        `Группа сохранена, но у ${eventWarnings} растений не записано стартовое событие`,
      );
    }
  };

  const handleSubmit = async (payload: UxCreateBatchSubmitPayload) => {
    const diaryForGroup = payload.diaryId?.trim() ? payload.diaryId.trim() : null;

    setLoading(true);
    try {
      if (mode === "create") {
        const group = await store.createPlantGroup({
          name: payload.batchName.trim(),
          diaryId: diaryForGroup ?? undefined,
        });

        await createPlantsInGroup(payload.items, group.id, diaryForGroup);
        message.success("Группа создана");
        void store.fetchPlantGroups();
        void store.fetchPlants();
        onMutationSuccess?.();
        onClose();
        return;
      }

      if (!editingGroup) {
        return;
      }

      await store.updatePlantGroup(editingGroup.id, {
        name: payload.batchName.trim(),
        diaryId: diaryForGroup ?? undefined,
      });

      const initialIds = new Set(editingGroup.plants.map(p => p.id));
      const keptSourceIds = new Set(
        payload.items.map(i => i.sourcePlantId).filter(Boolean) as string[],
      );

      for (const pid of initialIds) {
        if (!keptSourceIds.has(pid)) {
          await store.deletePlant(pid);
        }
      }

      const newItems = payload.items.filter(item => !item.sourcePlantId);
      const existingItems = payload.items.filter(item => item.sourcePlantId);

      for (const item of existingItems) {
        await store.updatePlant(item.sourcePlantId!, {
          name: item.name.trim(),
          diaryId: diaryForGroup,
        });
      }

      if (newItems.length > 0) {
        await createPlantsInGroup(newItems, editingGroup.id, diaryForGroup);
      }

      message.success("Группа обновлена");
      void store.fetchPlantGroups();
      void store.fetchPlants();
      onMutationSuccess?.();
      onClose();
    } catch (e) {
      console.error(e);
      message.error(mode === "create" ? "Не удалось создать группу" : "Не удалось сохранить группу");
    } finally {
      setLoading(false);
    }
  };

  const copy =
    mode === "create"
      ? {
          modalSubtitleTable: "Укажите название группы и добавьте растения.",
          modalSubtitleEditor:
            "Заполните поля растения (как при одиночном создании) и вернитесь к списку.",
          tableStepFooterHint: "Проверьте растения и нажмите «Создать группу».",
          groupEditorFooterHint: "Сохраните растение и вернитесь к списку.",
          groupEditorBackButtonLabel: "К списку растений",
          submitButtonLabel: "Создать группу",
          groupsTableEmpty: {
            title: "Растений пока нет",
            description: "Добавьте первое растение: сорт, дату, горшок, период.",
            addButton: "Добавить",
            submitErrorWhenEmpty: "Добавьте хотя бы одно растение с названием.",
          },
        }
      : {
          modalSubtitleTable: "Измените название группы и состав растений.",
          modalSubtitleEditor:
            "Заполните поля растения (как при одиночном создании) и вернитесь к списку группы.",
          tableStepFooterHint: "Проверьте растения и нажмите «Сохранить».",
          groupEditorFooterHint: "Сохраните растение и вернитесь к списку группы.",
          groupEditorBackButtonLabel: "Готово",
          submitButtonLabel: "Сохранить",
          groupsTableEmpty: {
            title: "Растений пока нет",
            description: "Добавьте растение в эту группу.",
            addButton: "Добавить",
            submitErrorWhenEmpty: "Добавьте хотя бы одно растение с названием.",
          },
        };

  const resolvedTitle =
    title ?? (mode === "edit" ? "Редактирование группы" : "Новая группа");

  return (
    <UxCreateBatchModal
      open={open}
      onClose={onClose}
      onSubmit={handleSubmit}
      loading={loading}
      title={resolvedTitle}
      mode={mode}
      hideQuantity
      batchNameFieldLabel="Название группы *"
      formResetKey={formResetKey}
      initialBatchName={mode === "edit" ? (editingGroup?.name ?? "") : ""}
      initialDiaryId={mode === "edit" ? (editingGroup?.diaryId ?? "") : ""}
      focusNewGroupOnOpen={focusNewPlantOnOpen}
      initialEditorSourcePlantId={initialEditorSourcePlantId}
      initialItems={initialItems}
      submitButtonLabel={copy.submitButtonLabel}
      modalSubtitleTable={copy.modalSubtitleTable}
      modalSubtitleEditor={copy.modalSubtitleEditor}
      tableStepFooterHint={copy.tableStepFooterHint}
      groupEditorFooterHint={copy.groupEditorFooterHint}
      groupEditorBackButtonLabel={copy.groupEditorBackButtonLabel}
      groupsTableEmptyCopy={copy.groupsTableEmpty}
      groupTableLabels={{
        colProduct: "Продукт",
        colName: "Имя и метка",
        colPeriod: "Период",
        periodNotSelected: "Не выбран",
        colPot: "Горшок",
        colActions: "Действия",
      }}
      diarySelect={diarySelect}
      productsModal={{
        ...productsModalConfig,
        products: productsModalConfig.products.map(product => {
          const catalogProduct = catalogProducts.find(p => p.id === product.id);
          if (!catalogProduct) {
            return product;
          }
          return {
            ...product,
            subtitle: formatPlantProductSelectionSubtitle(catalogProduct),
          };
        }),
      }}
      productCardLabels={productCardLabels}
      renderPlantEditor={args => <PlantCreatedBatchItemEditor {...args} />}
    />
  );
};
