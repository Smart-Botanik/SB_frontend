import { useMemo } from "react";

import { GrowboxIcon } from "@/core/components/atoms/EnvironmentTypeIcons";

import type { IProduct } from "@/interfaces";

import { EBrandCategory, EProductCategory } from "@/core/enums";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";

export type LocationCompactProductFieldProps = {
  value?: IProduct | null;
  onChange?: (value: IProduct | null) => void;
  disabled?: boolean;
};

export function LocationCompactProductField({
  value,
  onChange,
  disabled,
}: LocationCompactProductFieldProps) {
  const items = useMemo(() => {
    if (!value) return [];

    return [
      <ProductsBar.Item
        key={value.id}
        item={value}
        variant="compact"
        onRemove={() => onChange?.(null)}
      />,
    ];
  }, [onChange, value]);

  return (
    <ProductsBar
      disabled={disabled}
      icon={<GrowboxIcon />}
      addText={value ? "Заменить продукт" : "Выбрать продукт"}
      addButtonVariant="compact"
      items={items}
      limit={1}
      onSelect={(item: IProduct) => onChange?.(item)}
      productCategory={EProductCategory.TENT}
      brandCategory={EBrandCategory.TENT}
    />
  );
}
