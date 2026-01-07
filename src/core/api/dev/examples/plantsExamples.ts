import type { IPlantPreview } from "@/interfaces";

import seedBankMock from "@/assets/seedBankAvatars/00seeds.png";



export const generatePlantPreview = (plant: Partial<IPlantPreview> = {}) => ({
  id: "brand-id-1",
  name: "AK Auto",
  brand: {
    title: "420 Seeds",
    avatar: seedBankMock,
  },
  ...plant,
});
