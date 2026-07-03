import React, { useCallback, useMemo, useState } from "react";

import { ExclamationCircleOutlined } from "@ant-design/icons";

import { VentilationFanFormModal } from "./VentilationFanFormModal";
import {
  getVentilationFanProduct,
  isVentilationFanIncomplete,
} from "./locationClimateEquipmentUtils";

import type { IEquipmentVentilationFan } from "@/interfaces";

import VentilationIcon from "@/assets/ventilation_fan.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";

export type LocationVentilationFansFieldProps = {
  value?: IEquipmentVentilationFan[];
  onChange?: (fans: IEquipmentVentilationFan[]) => void;
  disabled?: boolean;
  variant?: "default" | "compact";
};

export const LocationVentilationFansField: React.FC<LocationVentilationFansFieldProps> = ({
  value = [],
  onChange,
  disabled,
  variant = "default",
}) => {
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const currentFan = useMemo(() => {
    if (editIndex == null) return null;
    return value[editIndex] ?? null;
  }, [editIndex, value]);

  const closeEdit = useCallback(() => setEditIndex(null), []);

  const openNewFan = useCallback(() => {
    onChange?.([
      ...value,
      {
        product: undefined,
        width: undefined,
        height: undefined,
        depth: undefined,
        airflowCapacity: undefined,
        count: 1,
      },
    ]);
    setEditIndex(value.length);
  }, [onChange, value]);

  const items = useMemo(() => {
    return value
      .map((fan, idx) => {
        const product = getVentilationFanProduct(fan);
        if (!product) return null;

        const incomplete = isVentilationFanIncomplete(fan);

        return (
          <ProductsBar.Item
            key={`${product.id}-${idx}`}
            item={product}
            variant={variant === "compact" ? "compact" : "default"}
            statusIcon={incomplete ? <ExclamationCircleOutlined /> : undefined}
            statusIconTooltip={incomplete ? "Укажите габариты" : undefined}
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
        icon={<VentilationIcon />}
        addText="Добавить вентилятор"
        addButtonVariant={variant === "compact" ? "compact" : "default"}
        items={items}
        onAddClick={openNewFan}
        onSelect={() => void 0}
        productCategory={EProductCategory.VENTILATION}
        brandCategory={EBrandCategory.VENTILATION}
        getItemOnClick={(index: number) => () => setEditIndex(index)}
      />

      <VentilationFanFormModal
        open={editIndex != null}
        fan={currentFan}
        isLoading={disabled}
        onCancel={closeEdit}
        onSave={nextFan => {
          if (editIndex == null) return;
          const next = value.slice();
          next[editIndex] = nextFan;
          onChange?.(next);
          closeEdit();
        }}
      />
    </>
  );
};
