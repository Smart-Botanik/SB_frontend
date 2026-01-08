import type { ITag } from "@/interfaces";

import defoliationIcon from "@/assets/techniques/defoliation_training.svg";
import dropsIcon from "@/assets/drops.svg";
import fimmingIcon from "@/assets/techniques/fimming_training.svg";
import hstIcon from "@/assets/techniques/hst_training.svg";
import lstIcon from "@/assets/techniques/lst_training.svg";
import mainLineIcon from "@/assets/techniques/main_line_training.svg";
import scrogIcon from "@/assets/techniques/scrog_training.svg";
import sogIcon from "@/assets/techniques/sog_training.svg";
import toppingIcon from "@/assets/techniques/topping_training.svg";


export const tagsExample: ITag[] = [
  {
    id: "tag-id-1",
    name: "Чистая вода",
    icon: { url: dropsIcon },
    type: "common",
  },
  {
    id: "tag-id-2",
    name: "SOG",
    icon: { url: sogIcon },
    type: "training",
  },
  {
    id: "tag-id-3",
    name: "SCROG",
    icon: { url: scrogIcon },
    type: "training",
  },
  {
    id: "tag-id-4",
    name: "Подрезка",
    icon: { url: defoliationIcon },
    type: "training",
  },
  {
    id: "tag-id-5",
    name: "FIM",
    icon: { url: fimmingIcon },
    type: "training",
  },
  {
    id: "tag-id-6",
    name: "HST",
    icon: { url: hstIcon },
    type: "training",
  },
  {
    id: "tag-id-7",
    name: "LST",
    icon: { url: lstIcon },
    type: "training",
  },
  {
    id: "tag-id-8",
    name: "Мейнлайнинг",
    icon: { url: mainLineIcon },
    type: "training",
  },
  {
    id: "tag-id-9",
    name: "Topping",
    icon: { url: toppingIcon },
    type: "training",
  },
];
