import React, { useEffect, useMemo, useState } from "react";

import { Button, Col, Form as AntdForm, Input, InputNumber, Modal, Row, Select } from "antd";

import type { IProduct } from "@/interfaces";
import type { IEquipmentAirFilter, TAirFilterType } from "@/interfaces";

import AirFilterIcon from "@/assets/air_filter.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";

const FILTER_TYPE_OPTIONS: { value: TAirFilterType; label: string }[] = [
  { value: "Carbon", label: "Угольный" },
  { value: "HEPA", label: "HEPA" },
  { value: "Pre-filter", label: "Предфильтр" },
];

interface AirFilterFormModalProps {
  open: boolean;
  filter: IEquipmentAirFilter | null;
  isLoading?: boolean;
  onCancel: () => void;
  onSave: (filter: IEquipmentAirFilter) => void;
}

export const AirFilterFormModal: React.FC<AirFilterFormModalProps> = ({
  open,
  filter,
  isLoading,
  onCancel,
  onSave,
}) => {
  const itemStyle = useMemo(() => ({ marginBottom: 8 }), []);
  const labelStyle = useMemo(() => ({ fontSize: 12, lineHeight: "16px" }), []);

  const [draft, setDraft] = useState<IEquipmentAirFilter>({});
  const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null);

  useEffect(() => {
    if (!open) return;

    const nextDraft: IEquipmentAirFilter = filter
      ? {
          product: filter.product
            ? {
                documentId: filter.product.documentId,
                name: filter.product.name,
              }
            : undefined,
          width: filter.width,
          height: filter.height,
          depth: filter.depth,
          filterType: filter.filterType,
          airflowCapacity: filter.airflowCapacity,
        }
      : {
          product: undefined,
          width: undefined,
          height: undefined,
          depth: undefined,
          filterType: undefined,
          airflowCapacity: undefined,
        };

    setDraft(nextDraft);

    if (filter?.product?.documentId && filter?.product?.name) {
      setSelectedProduct({
        id: filter.product.documentId,
        name: filter.product.name,
        avatar: { url: "" },
        category: EProductCategory.FILTER,
        brand: {
          id: "",
          avatar: { url: "" },
          name: "",
          category: EBrandCategory.FILTER,
        },
      });
    } else {
      setSelectedProduct(null);
    }
  }, [filter, open]);

  const canSave = useMemo(() => {
    const name = (draft.product?.name ?? "").trim();
    return Boolean(draft.product?.documentId || name);
  }, [draft.product?.documentId, draft.product?.name]);

  const productItems = useMemo(() => {
    if (!selectedProduct) return [];

    return [
      <ProductsBar.Item
        key={selectedProduct.id}
        item={selectedProduct}
        variant="compact"
        onRemove={() => {
          setSelectedProduct(null);
          setDraft(prev => ({
            ...prev,
            product: prev.product?.name ? { name: prev.product.name } : undefined,
          }));
        }}
      />,
    ];
  }, [selectedProduct]);

  return (
    <Modal
      open={open}
      title="Фильтр воздуха"
      onCancel={onCancel}
      styles={{
        body: {
          overflowX: "hidden",
        },
      }}
      footer={
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <Button
            shape="square"
            style={{
              fontSize: 12,
              fontWeight: "normal",
            }}
            onClick={onCancel}
            size="small"
            disabled={isLoading}
          >
            Отмена
          </Button>
          <Button
            type="primary"
            shape="square"
            style={{
              fontSize: 12,
              fontWeight: "normal",
            }}
            onClick={() => onSave(draft)}
            disabled={isLoading || !canSave}
          >
            Сохранить
          </Button>
        </div>
      }
    >
      <AntdForm layout="vertical">
        <AntdForm.Item label={<span style={labelStyle}>Продукт</span>} style={itemStyle}>
          <ProductsBar
            disabled={isLoading}
            icon={<AirFilterIcon />}
            addText={selectedProduct ? "Заменить продукт" : "Выбрать продукт"}
            addButtonVariant="compact"
            items={productItems}
            limit={1}
            onSelect={(item: IProduct) => {
              setSelectedProduct(item);
              setDraft(prev => ({
                ...prev,
                product: {
                  documentId: item.id,
                  name: item.name,
                },
              }));
            }}
            productCategory={EProductCategory.FILTER}
            brandCategory={EBrandCategory.FILTER}
          />
        </AntdForm.Item>

        {!selectedProduct ? (
          <AntdForm.Item label={<span style={labelStyle}>Название</span>} style={itemStyle}>
            <Input
              value={draft.product?.name ?? ""}
              placeholder="Например: Carbon Filter 100"
              disabled={isLoading}
              onChange={e => {
                const name = e.target.value;
                setDraft(prev => ({
                  ...prev,
                  product: name.trim() ? { name } : undefined,
                }));
              }}
            />
          </AntdForm.Item>
        ) : null}

        <AntdForm.Item label={<span style={labelStyle}>Габариты, см</span>} style={itemStyle}>
          <Row gutter={8}>
            <Col span={8}>
              <InputNumber
                value={draft.width}
                placeholder="Ш"
                style={{ width: "100%" }}
                disabled={isLoading}
                min={0}
                onChange={v =>
                  setDraft(prev => ({
                    ...prev,
                    width: v == null ? undefined : Number(v),
                  }))
                }
              />
            </Col>
            <Col span={8}>
              <InputNumber
                value={draft.height}
                placeholder="В"
                style={{ width: "100%" }}
                disabled={isLoading}
                min={0}
                onChange={v =>
                  setDraft(prev => ({
                    ...prev,
                    height: v == null ? undefined : Number(v),
                  }))
                }
              />
            </Col>
            <Col span={8}>
              <InputNumber
                value={draft.depth}
                placeholder="Г"
                style={{ width: "100%" }}
                disabled={isLoading}
                min={0}
                onChange={v =>
                  setDraft(prev => ({
                    ...prev,
                    depth: v == null ? undefined : Number(v),
                  }))
                }
              />
            </Col>
          </Row>
        </AntdForm.Item>

        <Row gutter={8}>
          <Col span={12}>
            <AntdForm.Item
              label={<span style={labelStyle}>Производительность, м³/ч</span>}
              style={itemStyle}
            >
              <InputNumber
                value={draft.airflowCapacity}
                disabled={isLoading}
                style={{ width: "100%" }}
                min={0}
                onChange={v =>
                  setDraft(prev => ({
                    ...prev,
                    airflowCapacity: v == null ? undefined : Number(v),
                  }))
                }
              />
            </AntdForm.Item>
          </Col>
          <Col span={12}>
            <AntdForm.Item label={<span style={labelStyle}>Тип фильтра</span>} style={itemStyle}>
              <Select
                value={draft.filterType}
                disabled={isLoading}
                allowClear
                placeholder="Выберите тип"
                options={FILTER_TYPE_OPTIONS}
                onChange={v =>
                  setDraft(prev => ({
                    ...prev,
                    filterType: v ?? undefined,
                  }))
                }
              />
            </AntdForm.Item>
          </Col>
        </Row>
      </AntdForm>
    </Modal>
  );
};
