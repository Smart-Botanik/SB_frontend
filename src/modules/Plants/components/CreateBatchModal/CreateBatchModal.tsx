import React from "react";

import { Modal, message } from "antd";

import type { IBrand } from "@/interfaces";

import {
  UxCreateBatchModal,
  type UxCreateBatchRemoveGroupContext,
  type UxCreateBatchSubmitPayload,
} from "@growing/ui";

import {
  useCleanCreatePlantGroupMutation,
  useCleanCreatePlantsMutation,
  useCreateNestPlantEventMutation,
} from "@/core/api";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { useBrands } from "@/modules/Brands";
import { mapBrandToUxOption, mapProductToUxOption } from "@/modules/Modals/organisms/loaders";
import { useProducts } from "@/modules/Products";

type TBatchRow = UxCreateBatchSubmitPayload["items"][number];

const PRODUCT_CARD_LABELS = {
  emptyTitle: "Продукт не выбран",
  emptyHint: "Выберите семя или товар из каталога.",
  choose: "Выбрать продукт",
  change: "Сменить",
  clearAria: "Сбросить продукт",
} as const;

const GROUPS_TABLE_EMPTY_LABELS = {
  title: "Групп пока нет",
  description:
    "Добавьте первую группу: продукт, горшок, период и сколько растений в партии.",
  addButton: "Добавить",
  submitErrorWhenEmpty: "Добавьте хотя бы одну группу с названием растения.",
} as const;

interface CreateBatchModalProps {
  open: boolean;
  onClose: () => void;
  /** Modal title (default: create batch with plants). */
  title?: string;
  /**
   * When defined, shows optional diary selector (level 1) and passes `diaryId` to API.
   * Pass `[]` to show the selector with no options yet; omit to hide the field entirely.
   */
  diaryOptions?: Array<{ value: string; label: string }>;
}

export const CreateBatchModal: React.FC<CreateBatchModalProps> = ({
  open,
  onClose,
  title = "Новая партия растений",
  diaryOptions
}) => {
  const [query, setQuery] = React.useState("");
  const [selectedBrand, setSelectedBrand] = React.useState<IBrand>();
  const [createPlantGroup, { isLoading: isCreatingBatch }] = useCleanCreatePlantGroupMutation();
  const [createPlants, { isLoading: isCreatingMany }] = useCleanCreatePlantsMutation();
  const [createPlantEvent] = useCreateNestPlantEventMutation();
  const { brands = [], isLoading: isBrandsLoading, isLastPage: isBrandsLastPage, fetchNextPage } = useBrands(
    query,
    EBrandCategory.BREADER
  );
  const {
    products = [],
    isLoading: isProductsLoading,
    isLastPage: isProductsLastPage,
    fetchNextPage: fetchMoreProducts,
  } = useProducts(query, EProductCategory.SEED, selectedBrand?.id ?? "");
  const isCreating = isCreatingBatch || isCreatingMany;

  const confirmRemoveGroup = React.useCallback((ctx: UxCreateBatchRemoveGroupContext) => {
    const label = ctx.name.trim() || "Группа без названия";
    const qty = Math.max(1, ctx.quantity);
    const plantsWord = qty === 1 ? "растение" : qty < 5 ? "растения" : "растений";

    return new Promise<boolean>(resolve => {
      Modal.confirm({
        title: ctx.isLastGroup ? "Удалить последнюю группу?" : "Удалить группу из партии?",
        content: ctx.isLastGroup
          ? "Список групп станет пустым — снова нажмите «Добавить», чтобы создать группу."
          : `Удалить «${label}» (${qty} ${plantsWord}) из списка?`,
        okText: ctx.isLastGroup ? "Очистить список" : "Удалить",
        okButtonProps: { danger: true },
        cancelText: "Отмена",
        onOk: () => resolve(true),
        onCancel: () => resolve(false),
      });
    });
  }, []);

  const buildInitialPayload = (row: TBatchRow, batchName: string, groupId: string) => {
    const payload: Record<string, unknown> = {
      initial: {
        name: row.name.trim(),
        count: row.quantity ?? 1,
        batchName,
        groupId,
      },
    };
    if (row.productLabel) payload.initial = { ...(payload.initial as object), product: row.productLabel };
    if (row.itemLabel) payload.initial = { ...(payload.initial as object), itemLabel: row.itemLabel };
    if (typeof row.potSize === "string" && row.potSize.trim()) {
      payload.initial = { ...(payload.initial as object), potSize: row.potSize.trim() };
    }
    if (row.potType) payload.initial = { ...(payload.initial as object), potType: row.potType };
    if (row.period) payload.initial = { ...(payload.initial as object), period: row.period };
    return payload;
  };

  const createInitialEvent = async (plantId: string, row: TBatchRow, batchName: string, groupId: string) => {
    const actionPath = "common.plant.created";
    await createPlantEvent({
      plantId,
      actionPath,
      payloadJson: JSON.stringify(buildInitialPayload(row, batchName, groupId)),
    }).unwrap();
  };

  const handleCreateBatch = async (payload: UxCreateBatchSubmitPayload) => {
    try {
      const createdGroup = await createPlantGroup({
        input: {
          name: payload.batchName.trim(),
          ...(payload.diaryId ? { diaryId: payload.diaryId } : {}),
        },
      }).unwrap();

      let createdTotal = 0;
      for (const row of payload.items) {
        const createdPlants = await createPlants({
          input: {
            name: row.name.trim(),
            count: Math.max(1, Number(row.quantity || 1)),
            groupId: createdGroup.id,
            ...(payload.diaryId ? { diaryId: payload.diaryId } : {}),
          },
        }).unwrap();
        createdTotal += createdPlants.length;
        await Promise.all(
          createdPlants.map(item => createInitialEvent(item.id, row, payload.batchName, createdGroup.id))
        );
      }

      message.success(createdTotal <= 1 ? "Растение добавлено" : `Добавлено растений: ${createdTotal}`);
      onClose();
    } catch (error) {
      message.error("Не удалось создать группу растений");
    }
  };

  return (
    <UxCreateBatchModal
      open={open}
      title={title}
      loading={isCreating}
      diarySelect={
        diaryOptions !== undefined
          ? {
              label: "Дневник (необязательно)",
              placeholderOption: "Без привязки к дневнику",
              options: diaryOptions,
            }
          : undefined
      }
      productsModal={{
        title: "Выбрать продукт",
        brands: brands.map(mapBrandToUxOption),
        products: products.map(mapProductToUxOption),
        isBrandsLoading,
        isProductsLoading,
        canLoadMoreBrands: !isBrandsLastPage,
        canLoadMoreProducts: !isProductsLastPage,
        onSearchChange: setQuery,
        onLoadMoreBrands: fetchNextPage,
        onLoadMoreProducts: fetchMoreProducts,
        onSelectBrand: brandId => {
          const brand = brands.find(item => item.id === brandId);
          if (brand) setSelectedBrand(brand);
        },
      }}
      productCardLabels={PRODUCT_CARD_LABELS}
      groupsTableEmptyCopy={GROUPS_TABLE_EMPTY_LABELS}
      confirmRemoveGroup={confirmRemoveGroup}
      onClose={onClose}
      onSubmit={handleCreateBatch}
    />
  );
};
