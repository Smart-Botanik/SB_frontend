import {
  EHealthAffectedParts,
  EHealthIssueCategory,
  EHealthSeverity,
} from "@/interfaces/PlantEvents/IPlantEvent";

export const HEALTH_ISSUE_CATEGORY_OPTIONS: { value: EHealthIssueCategory; label: string }[] = [
  { value: EHealthIssueCategory.Deficiency_N, label: "Дефицит N" },
  { value: EHealthIssueCategory.Deficiency_P, label: "Дефицит P" },
  { value: EHealthIssueCategory.Deficiency_K, label: "Дефицит K" },
  { value: EHealthIssueCategory.Deficiency_Ca_Mg, label: "Дефицит Ca/Mg" },
  { value: EHealthIssueCategory.Deficiency_Micro, label: "Микроэлементы" },
  { value: EHealthIssueCategory.Pest_Spider_Mite, label: "Паутинный клещ" },
  { value: EHealthIssueCategory.Pest_Aphids, label: "Тля" },
  { value: EHealthIssueCategory.Pest_Gnat, label: "Грибные комарики" },
  { value: EHealthIssueCategory.Pest_Thrips, label: "Трипсы" },
  { value: EHealthIssueCategory.Disease_Mold, label: "Плесень" },
  { value: EHealthIssueCategory.Disease_Mildew, label: "Мучнистая роса" },
  { value: EHealthIssueCategory.Disease_Root_Rot, label: "Корневая гниль" },
  { value: EHealthIssueCategory.Env_Light_Burn, label: "Ожог светом" },
  { value: EHealthIssueCategory.Env_Heat_Stress, label: "Тепловой стресс" },
  { value: EHealthIssueCategory.Env_Overwatering, label: "Перелив" },
  { value: EHealthIssueCategory.Env_Drought, label: "Засуха" },
  { value: EHealthIssueCategory.Nutrient_Lockout, label: "Блокировка питания" },
  { value: EHealthIssueCategory.Nutrient_Burn, label: "Ожог удобрениями" },
];

export const HEALTH_SEVERITY_OPTIONS: { value: EHealthSeverity; label: string }[] = [
  { value: EHealthSeverity.Low, label: "Низкий" },
  { value: EHealthSeverity.Medium, label: "Средний" },
  { value: EHealthSeverity.High, label: "Высокий" },
  { value: EHealthSeverity.Critical, label: "Критический" },
];

export const HEALTH_AFFECTED_PARTS_OPTIONS: {
  value: EHealthAffectedParts;
  label: string;
}[] = [
  { value: EHealthAffectedParts.Lower_Leaves, label: "Нижние листья" },
  { value: EHealthAffectedParts.Upper_Leaves, label: "Верхние листья" },
  { value: EHealthAffectedParts.New_Growth, label: "Новый прирост" },
  { value: EHealthAffectedParts.Whole_Plant, label: "Всё растение" },
  { value: EHealthAffectedParts.Stems, label: "Стебли" },
  { value: EHealthAffectedParts.Roots, label: "Корни" },
];
