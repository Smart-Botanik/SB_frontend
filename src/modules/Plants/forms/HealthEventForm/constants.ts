import type {
  EHealthAffectedParts,
  EHealthIssueCategory,
  EHealthSeverity,
} from "@/interfaces";

export const HEALTH_ISSUE_CATEGORY_OPTIONS: { value: EHealthIssueCategory; label: string }[] = [
  { value: "Deficiency_N", label: "Дефицит N" },
  { value: "Deficiency_P", label: "Дефицит P" },
  { value: "Deficiency_K", label: "Дефицит K" },
  { value: "Deficiency_Ca_Mg", label: "Дефицит Ca/Mg" },
  { value: "Deficiency_Micro", label: "Микроэлементы" },
  { value: "Pest_Spider_Mite", label: "Паутинный клещ" },
  { value: "Pest_Aphids", label: "Тля" },
  { value: "Pest_Gnat", label: "Грибные комарики" },
  { value: "Pest_Thrips", label: "Трипсы" },
  { value: "Disease_Mold", label: "Плесень" },
  { value: "Disease_Mildew", label: "Мучнистая роса" },
  { value: "Disease_Root_Rot", label: "Корневая гниль" },
  { value: "Env_Light_Burn", label: "Ожог светом" },
  { value: "Env_Heat_Stress", label: "Тепловой стресс" },
  { value: "Env_Overwatering", label: "Перелив" },
  { value: "Env_Drought", label: "Засуха" },
  { value: "Nutrient_Lockout", label: "Блокировка питания" },
  { value: "Nutrient_Burn", label: "Ожог удобрениями" },
];

export const HEALTH_SEVERITY_OPTIONS: { value: EHealthSeverity; label: string }[] = [
  { value: "Low", label: "Низкий" },
  { value: "Medium", label: "Средний" },
  { value: "High", label: "Высокий" },
  { value: "Critical", label: "Критический" },
];

export const HEALTH_AFFECTED_PARTS_OPTIONS: {
  value: EHealthAffectedParts;
  label: string;
}[] = [
  { value: "Lower_Leaves", label: "Нижние листья" },
  { value: "Upper_Leaves", label: "Верхние листья" },
  { value: "New_Growth", label: "Новый прирост" },
  { value: "Whole_Plant", label: "Всё растение" },
  { value: "Stems", label: "Стебли" },
  { value: "Roots", label: "Корни" },
];
