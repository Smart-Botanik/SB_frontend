import { omit } from "./omit";

import type { ICreateDiaryForm, IDiary, IPlant, ITemporaryPlant } from "@/interfaces";

/**
 * Преобразует данные дневника в значения формы для редактирования
 */
export const mapDiaryToFormValues = ({
  bloomLamps,
  vegetationLamps,
  plants,
  title,
  description,
  wateringType,
  roomType,
}: Partial<IDiary>): ICreateDiaryForm => ({
  bloomLamps,
  vegetationLamps,
  plants,
  title,
  description,
  wateringType,
  roomType,
});

/**
 * Очищает временные ID из растений перед сохранением
 * Преобразует ITemporaryPlant в IPlant, удаляя поле _tempId
 */
export const mapPlantsToReadyPlants = (plants?: (IPlant | ITemporaryPlant)[]): IPlant[] => {
  if (!plants) {
    return [];
  }

  return plants.map(plant => {
    if ("_tempId" in plant) {
      // ITemporaryPlant: удаляем _tempId и возвращаем как IPlant
      return omit(plant, "_tempId") as IPlant;
    }

    // IPlant: возвращаем как есть
    return plant;
  });
};

/**
 * Разделяет растения на новые (ITemporaryPlant) и существующие (IPlant)
 * @returns объект с newPlants и existingPlants
 */
export const separateNewAndExistingPlants = (plants?: (IPlant | ITemporaryPlant)[]) => {
  if (!plants) {
    return {
      newPlants: [],
      existingPlants: [],
    };
  }

  const newPlants: ITemporaryPlant[] = [];
  const existingPlants: IPlant[] = [];

  plants.forEach(plant => {
    if ("_tempId" in plant || !plant.id) {
      // Новое растение: имеет _tempId или не имеет id
      newPlants.push(plant as ITemporaryPlant);
    } else {
      // Существующее растение: имеет id
      existingPlants.push(plant as IPlant);
    }
  });

  return {
    newPlants,
    existingPlants,
  };
};

/**
 * Преобразует массив растений в массив их ID
 */
export const mapPlantsToPlantIds = (plants: IPlant[]): string[] => {
  return plants.map(plant => plant.id).filter((id): id is string => !!id);
};
