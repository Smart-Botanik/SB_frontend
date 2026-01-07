import { EPeriod } from "@/core/enums";

export const periodTranslations = {
  [EPeriod.GERMINTATION]: "Герментация",
  [EPeriod.VEGA]: "Вегетация",
  [EPeriod.BLOOM]: "Цветение",
  [EPeriod.HARVEST]: "Харвест",
};

export const periodColors: { [key: string | EPeriod]: string } = {
  [EPeriod.BLOOM]: "gold",
  [EPeriod.GERMINTATION]: "blue",
  [EPeriod.HARVEST]: "volcano",
  [EPeriod.VEGA]: "green",
};
