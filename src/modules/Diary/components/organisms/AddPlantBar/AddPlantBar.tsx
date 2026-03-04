import React, { useCallback, useState } from "react";

import { CheckCircleOutlined, PlusCircleOutlined } from "@ant-design/icons";
import { useFormikContext } from "formik";

import { ProductsBar } from "../ProductsBar";

import { DeletePlantModal } from "./DeletePlantModal";
import { EditPlantInDiaryModal } from "./EditPlantInDiaryModal";

import type { ICreateDiaryForm, IPlant, IProduct, ITemporaryPlant } from "@/interfaces";

import PlantIcon from "@/assets/plant_icon.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { generateTempId } from "@/core/utils";

interface IAddPlantBarProps {
  limit: number;
  fieldName: string;
  disabled?: boolean;
}

export const AddPlantBar: React.FC<IAddPlantBarProps> = ({ limit, fieldName, disabled }) => {
  const formik = useFormikContext<ICreateDiaryForm>();
  const field = fieldName as keyof ICreateDiaryForm;
  const plants = formik.values[field] as (IPlant | ITemporaryPlant)[] | undefined;

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [plantToDelete, setPlantToDelete] = useState<IPlant | null>(null);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [plantToEdit, setPlantToEdit] = useState<IPlant | ITemporaryPlant | null>(null);

  const handleRemoveFromForm = useCallback(
    (item: IPlant | ITemporaryPlant) => {
      const currentItems = formik.values[field] as (IPlant | ITemporaryPlant)[];
      // Удаляем по временному ID для ITemporaryPlant, по id для IPlant
      const identifier = "_tempId" in item ? item._tempId : item.id;

      const updatedItems = currentItems.filter(plant => {
        if ("_tempId" in plant) {
          // ITemporaryPlant: сравниваем по _tempId
          return plant._tempId !== identifier;
        } else {
          // IPlant: сравниваем по id
          return plant.id !== identifier;
        }
      });

      formik.setFieldValue(field, updatedItems);
    },
    [field, formik]
  );

  const handleRemove = useCallback(
    (item: IPlant | ITemporaryPlant) => {
      // Если это новое растение (ITemporaryPlant) - удаляем сразу без модалки
      if ("_tempId" in item) {
        handleRemoveFromForm(item);
        return;
      }

      // Если это сохраненное растение (IPlant) - показываем модальное окно
      setPlantToDelete(item);
      setDeleteModalOpen(true);
    },
    [handleRemoveFromForm]
  );

  const handleSelect = useCallback(
    (item: IProduct) => {
      const currentItems = formik.values[field] as (IPlant | ITemporaryPlant)[];
      // Для новых растений при редактировании создаем ITemporaryPlant
      // ITemporaryPlant имеет структуру { product: IProduct, _tempId: string }
      const newPlant: ITemporaryPlant = {
        product: item,
        _tempId: generateTempId(),
      };
      const updatedItems = [...currentItems, newPlant];
      formik.setFieldValue(field, updatedItems);
    },
    [field, formik]
  );

  // Модалка удаления
  const closeDeleteModal = useCallback(() => {
    setDeleteModalOpen(false);
    setPlantToDelete(null);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (plantToDelete) {
      handleRemoveFromForm(plantToDelete);
      closeDeleteModal();
    }
  }, [plantToDelete, handleRemoveFromForm, closeDeleteModal]);

  const openEditModal = useCallback((plant: IPlant | ITemporaryPlant) => {
    setPlantToEdit(plant);
    setEditModalOpen(true);
  }, []);

  const closeEditModal = useCallback(() => {
    setEditModalOpen(false);
    setPlantToEdit(null);
  }, []);

  const handleUpdatedPlant = useCallback(
    (updated: IPlant | ITemporaryPlant) => {
      const currentItems = (formik.values[field] as (IPlant | ITemporaryPlant)[]) ?? [];

      const updatedItems = currentItems.map(p => {
        if ("_tempId" in updated) {
          if ("_tempId" in p) {
            return p._tempId === updated._tempId ? updated : p;
          }
          return p;
        }

        if ("_tempId" in p) {
          return p;
        }

        return p.id === updated.id ? updated : p;
      });

      formik.setFieldValue(field, updatedItems);
    },
    [field, formik]
  );

  const isReactElement = (value: unknown): value is React.ReactElement => {
    return React.isValidElement(value);
  };

  const items =
    plants
      ?.map((plant: IPlant | ITemporaryPlant) => {
        // Используем временный ID для key, если это ITemporaryPlant, иначе обычный ID из IPlant
        const key = "_tempId" in plant ? plant._tempId : plant.id;

        if (!plant.product) {
          return null;
        }

        // Определяем статус: сохраненное растение или новое
        const isSaved = !("_tempId" in plant);
        // Иконка статуса: CheckCircleOutlined для сохраненного, PlusCircleOutlined для нового
        const statusIcon = isSaved ? (
          <CheckCircleOutlined style={{ color: "#52c41a" }} />
        ) : (
          <PlusCircleOutlined style={{ color: "#1890ff" }} />
        );
        // Текст для tooltip в зависимости от статуса
        const statusIconTooltip = isSaved
          ? "Растение сохранено в базе данных. При удалении будет выполнено удаление из базы данных."
          : "Новое растение. Будет создано при сохранении дневника. Можно удалить без подтверждения.";

        return (
          <ProductsBar.Item
            key={key}
            item={plant.product}
            onRemove={() => handleRemove(plant)}
            statusIcon={statusIcon}
            statusIconTooltip={statusIconTooltip}
            removeButtonId={`remove-plant-btn-${key}`}
          />
        );
      })
      .filter(isReactElement) || [];

  // Функция для генерации id элементов растений в форме
  const getPlantItemId = useCallback(
    (index: number, item: React.ReactElement): string | undefined => {
      const plantsArray = plants as (IPlant | ITemporaryPlant)[] | undefined;
      if (!plantsArray || index >= plantsArray.length) {
        return undefined;
      }
      const plant = plantsArray[index];
      const key = "_tempId" in plant ? plant._tempId : plant.id;
      return `plant-item-${key}`;
    },
    [plants]
  );

  const getPlantItemOnClick = useCallback(
    (index: number): (() => void) | undefined => {
      const plantsArray = plants as (IPlant | ITemporaryPlant)[] | undefined;
      if (!plantsArray || index >= plantsArray.length) {
        return undefined;
      }

      const plant = plantsArray[index];
      return () => openEditModal(plant);
    },
    [plants, openEditModal]
  );

  return (
    <>
      <ProductsBar
        limit={limit}
        onSelect={handleSelect}
        disabled={disabled}
        icon={<PlantIcon />}
        addText="Добавить растение"
        items={items}
        productCategory={EProductCategory.SEED}
        brandCategory={EBrandCategory.BREADER}
        getItemId={getPlantItemId}
        getItemOnClick={getPlantItemOnClick}
      />
      <DeletePlantModal
        open={deleteModalOpen}
        onConfirm={handleConfirmDelete}
        onClose={closeDeleteModal}
        plant={plantToDelete as IPlant}
      />
      <EditPlantInDiaryModal
        open={editModalOpen}
        plant={plantToEdit}
        onClose={closeEditModal}
        onUpdatedPlant={handleUpdatedPlant}
      />
    </>
  );
};
