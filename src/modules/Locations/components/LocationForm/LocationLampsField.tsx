import React, { useCallback, useMemo, useState } from "react";

import { ExclamationCircleOutlined } from "@ant-design/icons";

import { LampFormModal } from "./LampFormModal";
import { getLampProduct, isLampIncomplete } from "./locationClimateEquipmentUtils";

import type { IEquipmentLamp } from "@/interfaces";

import LampIcon from "@/assets/led_lamp.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";

export type LocationLampsFieldProps = {
  value?: IEquipmentLamp[];
  onChange?: (lamps: IEquipmentLamp[]) => void;
  disabled?: boolean;
  variant?: "default" | "compact";
  addText?: string;
};

export const LocationLampsField: React.FC<LocationLampsFieldProps> = ({
  value = [],
  onChange,
  disabled,
  variant = "default",
  addText = "Добавить лампу",
}) => {
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const currentLamp = useMemo(() => {
    if (editIndex == null) return null;
    return value[editIndex] ?? null;
  }, [editIndex, value]);

  const closeEdit = useCallback(() => setEditIndex(null), []);

  const openNewLamp = useCallback(() => {
    onChange?.([
      ...value,
      {
        product: undefined,
        type: undefined,
        wattage: undefined,
        width: undefined,
        length: undefined,
        thickness: undefined,
        count: 1,
      },
    ]);
    setEditIndex(value.length);
  }, [onChange, value]);

  const items = useMemo(() => {
    return value
      .map((lamp, idx) => {
        const product = getLampProduct(lamp);
        if (!product) return null;

        const incomplete = isLampIncomplete(lamp);

        return (
          <ProductsBar.Item
            key={`${product.id}-${idx}`}
            item={product}
            variant={variant === "compact" ? "compact" : "default"}
            statusIcon={incomplete ? <ExclamationCircleOutlined /> : undefined}
            statusIconTooltip={incomplete ? "Укажите характеристики" : undefined}
            onRemove={() => {
              const next = value.slice();
              next.splice(idx, 1);
              onChange?.(next);
              if (editIndex === idx) {
                closeEdit();
              }
            }}
          />
        );
      })
      .filter(Boolean) as React.ReactElement[];
  }, [closeEdit, editIndex, onChange, value, variant]);

  return (
    <>
      <ProductsBar
        disabled={disabled}
        icon={<LampIcon />}
        addText={addText}
        addButtonVariant={variant === "compact" ? "compact" : "default"}
        items={items}
        onAddClick={openNewLamp}
        onSelect={() => void 0}
        productCategory={EProductCategory.LAMP}
        brandCategory={EBrandCategory.LAMP}
        getItemOnClick={(index: number) => () => setEditIndex(index)}
      />

      <LampFormModal
        open={editIndex != null}
        lamp={currentLamp}
        isLoading={disabled}
        onCancel={closeEdit}
        onSave={nextLamp => {
          if (editIndex == null) return;
          const next = value.slice();
          next[editIndex] = nextLamp;
          onChange?.(next);
          closeEdit();
        }}
      />
    </>
  );
};
