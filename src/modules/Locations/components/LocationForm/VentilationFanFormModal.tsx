import React, { useEffect, useMemo, useState } from "react";

import {
  Button,
  Col,
  Form as AntdForm,
  Input,
  InputNumber,
  Modal,
  Row,
} from "antd";

import type { IProduct } from "@/interfaces";
import type { IEquipmentVentilationFan } from "@/interfaces";

import VentilationIcon from "@/assets/ventilation_fan.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";

interface VentilationFanFormModalProps {
  open: boolean;
  fan: IEquipmentVentilationFan | null;
  isLoading?: boolean;
  onCancel: () => void;
  onSave: (fan: IEquipmentVentilationFan) => void;
}

export const VentilationFanFormModal: React.FC<VentilationFanFormModalProps> = ({
  open,
  fan,
  isLoading,
  onCancel,
  onSave,
}) => {
  const itemStyle = useMemo(() => ({ marginBottom: 8 }), []);
  const labelStyle = useMemo(() => ({ fontSize: 12, lineHeight: "16px" }), []);

  const [draft, setDraft] = useState<IEquipmentVentilationFan>({});
  const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null);

  useEffect(() => {
    if (!open) return;

    const nextDraft: IEquipmentVentilationFan = fan
      ? {
          product: fan.product
            ? {
                documentId: fan.product.documentId,
                name: fan.product.name,
              }
            : undefined,
          width: fan.width,
          height: fan.height,
          depth: fan.depth,
          airflowCapacity: fan.airflowCapacity,
          count: fan.count ?? 1,
        }
      : {
          product: undefined,
          width: undefined,
          height: undefined,
          depth: undefined,
          airflowCapacity: undefined,
          count: 1,
        };

    setDraft(nextDraft);

    if (fan?.product?.documentId && fan?.product?.name) {
      setSelectedProduct({
        id: fan.product.documentId,
        name: fan.product.name,
        avatar: { url: "" },
        category: EProductCategory.VENTILATION,
        brand: {
          id: "",
          avatar: { url: "" },
          name: "",
          category: EBrandCategory.VENTILATION,
        },
      });
    } else {
      setSelectedProduct(null);
    }
  }, [fan, open]);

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
      title="Вентилятор"
      onCancel={onCancel}
      footer={
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <Button onClick={onCancel} disabled={isLoading}>
            Отмена
          </Button>
          <Button type="primary" onClick={() => onSave(draft)} disabled={isLoading || !canSave}>
            Сохранить
          </Button>
        </div>
      }
    >
      <AntdForm layout="vertical">
        <AntdForm.Item label={<span style={labelStyle}>Продукт</span>} style={itemStyle}>
          <ProductsBar
            disabled={isLoading}
            icon={<VentilationIcon />}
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
            productCategory={EProductCategory.VENTILATION}
            brandCategory={EBrandCategory.VENTILATION}
          />
        </AntdForm.Item>

        {!selectedProduct ? (
          <AntdForm.Item label={<span style={labelStyle}>Название</span>} style={itemStyle}>
            <Input
              value={draft.product?.name ?? ""}
              placeholder="Например: AC Infinity Cloudline T4"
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
            <AntdForm.Item label={<span style={labelStyle}>Кол-во</span>} style={itemStyle}>
              <InputNumber
                value={draft.count ?? 1}
                disabled={isLoading}
                style={{ width: "100%" }}
                min={1}
                onChange={v =>
                  setDraft(prev => ({
                    ...prev,
                    count: v == null ? 1 : Number(v),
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
