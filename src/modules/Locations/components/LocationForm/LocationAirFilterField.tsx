import React, { useCallback, useMemo, useState } from "react";

import { ExclamationCircleOutlined } from "@ant-design/icons";

import { AirFilterFormModal } from "./AirFilterFormModal";
import {
  getAirFilterProduct,
  isAirFilterIncomplete,
} from "./locationClimateEquipmentUtils";

import type { IEquipmentAirFilter } from "@/interfaces";

import AirFilterIcon from "@/assets/air_filter.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";

export type LocationAirFilterFieldProps = {
  value?: IEquipmentAirFilter[];
  onChange?: (filters: IEquipmentAirFilter[]) => void;
  disabled?: boolean;
  variant?: "default" | "compact";
};

export const LocationAirFilterField: React.FC<LocationAirFilterFieldProps> = ({
  value = [],
  onChange,
  disabled,
  variant = "default",
}) => {
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const currentFilter = useMemo(() => {
    if (editIndex == null) return null;
    return value[editIndex] ?? null;
  }, [editIndex, value]);

  const closeEdit = useCallback(() => setEditIndex(null), []);

  const openNewFilter = useCallback(() => {
    onChange?.([
      ...value,
      {
        product: undefined,
        width: undefined,
        height: undefined,
        depth: undefined,
        filterType: undefined,
        airflowCapacity: undefined,
      },
    ]);
    setEditIndex(value.length);
  }, [onChange, value]);

  const items = useMemo(() => {
    return value
      .map((filter, idx) => {
        const product = getAirFilterProduct(filter);
        if (!product) return null;

        const incomplete = isAirFilterIncomplete(filter);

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
        icon={<AirFilterIcon />}
        addText="Добавить фильтр"
        addButtonVariant={variant === "compact" ? "compact" : "default"}
        items={items}
        limit={1}
        onAddClick={openNewFilter}
        onSelect={() => void 0}
        productCategory={EProductCategory.FILTER}
        brandCategory={EBrandCategory.FILTER}
        getItemOnClick={(index: number) => () => setEditIndex(index)}
      />

      <AirFilterFormModal
        open={editIndex != null}
        filter={currentFilter}
        isLoading={disabled}
        onCancel={closeEdit}
        onSave={nextFilter => {
          if (editIndex == null) return;
          const next = value.slice();
          next[editIndex] = nextFilter;
          onChange?.(next);
          closeEdit();
        }}
      />
    </>
  );
};
