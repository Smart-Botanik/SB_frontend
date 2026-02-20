import { EPeriod } from "@/core/enums";

export const periodTranslations: Record<EPeriod, string> = {
  [EPeriod.GERM]: "Герментация",
  [EPeriod.VEGA]: "Вегетация",
  [EPeriod.BLOOM]: "Цветение",
  [EPeriod.HARVEST]: "Харвест",
};

export const periodColors: Record<EPeriod, string> = {
  [EPeriod.BLOOM]: "gold",
  [EPeriod.GERM]: "blue",
  [EPeriod.HARVEST]: "volcano",
  [EPeriod.VEGA]: "green",
};
