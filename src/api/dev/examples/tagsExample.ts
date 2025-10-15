import type { ITag } from "@/interfaces";

import defoliationIcon from "@/assets/defoliation_training.svg";
import dropsIcon from "@/assets/drops.svg";
import fimmingIcon from "@/assets/fimming_training.svg";
import hstIcon from "@/assets/hst_training.svg";
import lstIcon from "@/assets/lst_training.svg";
import mainLineIcon from "@/assets/main_line_training.svg";
import scrogIcon from "@/assets/scrog_training.svg";
import sogIcon from "@/assets/sog_training.svg";
import toppingIcon from "@/assets/topping_training.svg";


export const tagsExample: ITag[] = [
  {
    id: "tag-id-1",
    name: "Чистая вода",
    icon: dropsIcon,
    type: "common",
  },
  {
    id: "tag-id-2",
    name: "SOG",
    icon: sogIcon,
    type: "training",
  },
  {
    id: "tag-id-3",
    name: "SCROG",
    icon: scrogIcon,
    type: "training",
  },
  {
    id: "tag-id-4",
    name: "Подрезка",
    icon: defoliationIcon,
    type: "training",
  },
  {
    id: "tag-id-5",
    name: "FIM",
    icon: fimmingIcon,
    type: "training",
  },
  {
    id: "tag-id-6",
    name: "HST",
    icon: hstIcon,
    type: "training",
  },
  {
    id: "tag-id-7",
    name: "LST",
    icon: lstIcon,
    type: "training",
  },
  {
    id: "tag-id-8",
    name: "Мейнлайнинг",
    icon: mainLineIcon,
    type: "training",
  },
  {
    id: "tag-id-9",
    name: "Topping",
    icon: toppingIcon,
    type: "training",
  },
];
