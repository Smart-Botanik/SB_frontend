import { createContext, useContext } from "react";

interface IPlantContextValue {
  /**
   * Дата начала растения для расчета дней и недель
   */
  startedAt?: string;
  /**
   * ID растения
   */
  id?: string;
}

export const PlantContext = createContext<IPlantContextValue>({});

export const usePlantContext = () => {
  return useContext(PlantContext);
};
