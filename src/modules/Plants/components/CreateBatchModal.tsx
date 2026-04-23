import React, { useMemo, useState } from "react";

import type { UxCreateBatchSubmitPayload } from "@growing/ui";
import { UxCreateBatchModal } from "@growing/ui";
import { message } from "antd";

import type { IBrand } from "@/interfaces";

import {
  useCleanCreatePlantGroupMutation,
  useCleanCreatePlantsMutation,
  useCleanDeletePlantMutation,
  useCleanUpdatePlantGroupMutation,
  useCleanUpdatePlantMutation,
} from "@/core/api";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { useBrands } from "@/modules/Brands";
import { mapBrandToUxOption, mapProductToUxOption } from "@/modules/Modals/organisms/loaders";
import { useProducts } from "@/modules/Products";
import { mapPlantToUxBatchInitialItem } from "@/modules/Plants/utils/plantBatchRead";

export type CreateBatchModalDiaryOption = { value: string; label: string };

export type CreateBatchModalEditingBatch = {
  id: string;
  name: string;
  diaryId?: string | null;
  plants: Array<{ id: string; name: string; createdAt: string; current?: unknown }>;
};

export type CreateBatchModalProps = {
  open: boolean;
  onClose: () => void;
  mode?: "create" | "edit";
  editingBatch?: CreateBatchModalEditingBatch | null;
  title?: string;
  diaryOptions: CreateBatchModalDiaryOption[];
  /** Opens edit flow with a new empty group in the editor (append to batch). */
  focusNewGroupOnOpen?: boolean;
  /** Opens edit flow with the group editor focused on this plant id. */
  initialEditorSourcePlantId?: string | null;
  /**
   * After batch mutation succeeds: create (new batch + plants) or edit (save party).
   * Runs before `onClose` — use e.g. to navigate to `/plant-batches`.
   */
  onMutationSuccess?: () => void;
};

export const CreateBatchModal: React.FC<CreateBatchModalProps> = ({
  open,
  onClose,
  mode = "create",
  editingBatch = null,
  title,
  diaryOptions,
  focusNewGroupOnOpen = false,
  initialEditorSourcePlantId = null,
  onMutationSuccess,
}) => {
  const [createGroup, { isLoading: creatingBatch }] = useCleanCreatePlantGroupMutation();
  const [createPlants, { isLoading: creatingPlants }] = useCleanCreatePlantsMutation();
  const [updateGroup, { isLoading: updatingBatch }] = useCleanUpdatePlantGroupMutation();
  const [updatePlant, { isLoading: updatingPlant }] = useCleanUpdatePlantMutation();
  const [deletePlant, { isLoading: deletingPlant }] = useCleanDeletePlantMutation();

  const loading =
    creatingBatch || creatingPlants || updatingBatch || updatingPlant || deletingPlant;

  const formResetKey =
    mode === "edit" && editingBatch
      ? `${editingBatch.id}|${focusNewGroupOnOpen ? "1" : "0"}|${initialEditorSourcePlantId ?? ""}`
      : "create";

  const initialItems = useMemo(() => {
    if (mode !== "edit" || !editingBatch?.plants?.length) {
      return undefined;
    }
    return editingBatch.plants.map(mapPlantToUxBatchInitialItem);
  }, [mode, editingBatch?.id, editingBatch?.plants]);

  const diarySelect =
    diaryOptions.length > 0
      ? {
          label: "Дневник",
          placeholderOption: "Без дневника",
          options: diaryOptions,
        }
      : undefined;

  const [productPickerQuery, setProductPickerQuery] = useState("");
  const [productPickerBrand, setProductPickerBrand] = useState<IBrand>();

  const {
    brands: catalogBrands = [],
    isLoading: isCatalogBrandsLoading,
    isLastPage: isCatalogBrandsLastPage,
    fetchNextPage: fetchNextCatalogBrandsPage,
  } = useBrands(productPickerQuery, EBrandCategory.BREADER);
  const {
    products: catalogProducts = [],
    isLoading: isCatalogProductsLoading,
    isLastPage: isCatalogProductsLastPage,
    fetchNextPage: fetchMoreCatalogProducts,
  } = useProducts(productPickerQuery, EProductCategory.SEED, productPickerBrand?.id ?? "");

  React.useEffect(() => {
    if (!open) {
      setProductPickerQuery("");
      setProductPickerBrand(undefined);
    }
  }, [open]);

  const handleSubmit = async (payload: UxCreateBatchSubmitPayload) => {
    const diaryForBatch = payload.diaryId?.trim() ? payload.diaryId.trim() : null;

    try {
      if (mode === "create") {
        const group = await createGroup({
          input: { name: payload.batchName.trim(), diaryId: diaryForBatch ?? undefined },
        }).unwrap();

        for (const item of payload.items) {
          const count = Math.max(1, Number(item.quantity || 1));
          await createPlants({
            input: {
              name: item.name.trim(),
              count,
              groupId: group.id,
              diaryId: diaryForBatch ?? undefined,
            },
          }).unwrap();
        }
        message.success("Группа создана");
        onMutationSuccess?.();
        onClose();
        return;
      }

      if (!editingBatch) {
        return;
      }

      await updateGroup({
        id: editingBatch.id,
        input: {
          name: payload.batchName.trim(),
          diaryId: diaryForBatch,
        },
      }).unwrap();

      const initialIds = new Set(editingBatch.plants.map(p => p.id));
      const keptSourceIds = new Set(
        payload.items.map(i => i.sourcePlantId).filter(Boolean) as string[],
      );

      for (const pid of initialIds) {
        if (!keptSourceIds.has(pid)) {
          await deletePlant({ id: pid }).unwrap();
        }
      }

      for (const item of payload.items) {
        const count = Math.max(1, Number(item.quantity || 1));
        if (item.sourcePlantId) {
          await updatePlant({
            id: item.sourcePlantId,
            input: {
              name: item.name.trim(),
              diaryId: diaryForBatch,
            },
          }).unwrap();
          if (count > 1) {
            await createPlants({
              input: {
                name: item.name.trim(),
                count: count - 1,
                groupId: editingBatch.id,
                diaryId: diaryForBatch ?? undefined,
              },
            }).unwrap();
          }
        } else {
          await createPlants({
            input: {
              name: item.name.trim(),
              count,
              groupId: editingBatch.id,
              diaryId: diaryForBatch ?? undefined,
            },
          }).unwrap();
        }
      }

      message.success("Группа обновлена");
      onMutationSuccess?.();
      onClose();
    } catch (e) {
      console.error(e);
      message.error(mode === "create" ? "Не удалось создать группу" : "Не удалось сохранить группу");
    }
  };

  const copy =
    mode === "create"
      ? {
          modalSubtitleTable: "Укажите название партии и добавьте группы растений.",
          modalSubtitleEditor:
            "Заполните поля группы, затем вернитесь к таблице и нажмите «Создать партию».",
          tableStepFooterHint: "Проверьте группы и нажмите «Создать партию».",
          groupEditorFooterHint:
            "Заполните группу и вернитесь к списку, затем создайте партию одной кнопкой.",
          groupEditorBackButtonLabel: "К списку групп",
          submitButtonLabel: "Создать партию",
          groupsTableEmpty: {
            title: "Групп пока нет",
            description:
              "Добавьте первую группу: продукт, горшок, период и сколько растений в партии.",
            addButton: "Добавить",
            submitErrorWhenEmpty: "Добавьте хотя бы одну группу с названием растения.",
          },
        }
      : {
          modalSubtitleTable: "Измените название партии и состав групп.",
          modalSubtitleEditor: "Измените поля группы и вернитесь к таблице партии.",
          tableStepFooterHint: "Проверьте группы и нажмите «Сохранить партию».",
          groupEditorFooterHint: "Сохраните изменения группы и вернитесь к таблице партии.",
          groupEditorBackButtonLabel: "Готово",
          submitButtonLabel: "Сохранить партию",
          groupsTableEmpty: {
            title: "Групп пока нет",
            description: "Добавьте группу, чтобы указать растения в этой партии.",
            addButton: "Добавить",
            submitErrorWhenEmpty: "Добавьте хотя бы одну группу с названием растения.",
          },
        };

  return (
    <UxCreateBatchModal
      open={open}
      onClose={onClose}
      onSubmit={handleSubmit}
      loading={loading}
      title={
        title ??
        (mode === "edit" ? "Редактирование партии" : "Новая партия")
      }
      mode={mode}
      formResetKey={formResetKey}
      initialBatchName={mode === "edit" ? (editingBatch?.name ?? "") : ""}
      initialDiaryId={mode === "edit" ? (editingBatch?.diaryId ?? "") : ""}
      focusNewGroupOnOpen={focusNewGroupOnOpen}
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
        colQuantity: "Кол-во",
        periodNotSelected: "Не выбран",
        colPot: "Горшок",
        colActions: "Действия",
      }}
      diarySelect={diarySelect}
      productsModal={{
        title: "Выбрать продукт",
        brands: catalogBrands.map(mapBrandToUxOption),
        products: catalogProducts.map(mapProductToUxOption),
        isBrandsLoading: isCatalogBrandsLoading,
        isProductsLoading: isCatalogProductsLoading,
        canLoadMoreBrands: !isCatalogBrandsLastPage,
        canLoadMoreProducts: !isCatalogProductsLastPage,
        onSearchChange: setProductPickerQuery,
        onLoadMoreBrands: fetchNextCatalogBrandsPage,
        onLoadMoreProducts: fetchMoreCatalogProducts,
        onSelectBrand: brandId => {
          const brand = catalogBrands.find(b => b.id === brandId);
          if (brand) {
            setProductPickerBrand(brand);
          }
        },
      }}
      productCardLabels={{
        emptyTitle: "Продукт не выбран",
        emptyHint: "Выберите семя или товар из каталога",
        choose: "Выбрать продукт",
        change: "Сменить",
        clearAria: "Сбросить продукт",
      }}
    />
  );
};
