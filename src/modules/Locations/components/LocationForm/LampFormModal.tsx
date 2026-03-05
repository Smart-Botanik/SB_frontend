import React, { useEffect, useMemo, useState } from "react";

import {
  Button,
  Col,
  Form as AntdForm,
  Input,
  InputNumber,
  Modal,
  Row,
  Select,
  Typography,
} from "antd";

import type { IProduct } from "@/interfaces";
import type { ELampType, IEquipmentLamp } from "@/interfaces";

import LampIcon from "@/assets/led_lamp.svg?react";
import { EBrandCategory, EProductCategory } from "@/core/enums";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";

const LAMP_TYPE_OPTIONS: { value: ELampType; label: string }[] = [
  { value: "LED", label: "LED (Light Emitting Diode)" },
  { value: "HPS", label: "HPS (ДНаТ)" },
  { value: "MH", label: "MH (ДРИ)" },
  { value: "CFL", label: "CFL (ЭСЛ)" },
  { value: "Mixed", label: "Mixed (Комбинированные системы)" },
];

interface LampFormModalProps {
  open: boolean;
  lamp: IEquipmentLamp | null;
  isLoading?: boolean;

  onCancel: () => void;
  onSave: (lamp: IEquipmentLamp) => void;
}

export const LampFormModal: React.FC<LampFormModalProps> = ({
  open,
  lamp,
  isLoading,
  onCancel,
  onSave,
}) => {
  const itemStyle = useMemo(() => ({ marginBottom: 8 }), []);
  const labelStyle = useMemo(() => ({ fontSize: 12, lineHeight: "16px" }), []);

  const [draft, setDraft] = useState<IEquipmentLamp>({});
  const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null);

  useEffect(() => {
    if (!open) return;

    const nextDraft: IEquipmentLamp = lamp
      ? {
          product: lamp.product
            ? {
                documentId: lamp.product.documentId,
                name: lamp.product.name,
              }
            : undefined,
          type: lamp.type,
          wattage: lamp.wattage,
          width: lamp.width,
          length: lamp.length,
          thickness: lamp.thickness,
          count: lamp.count ?? 1,
        }
      : {
          product: undefined,
          type: undefined,
          wattage: undefined,
          width: undefined,
          length: undefined,
          thickness: undefined,
          count: 1,
        };

    setDraft(nextDraft);

    if (lamp?.product?.documentId && lamp?.product?.name) {
      setSelectedProduct({
        id: lamp.product.documentId,
        name: lamp.product.name,
        avatar: { url: "" },
        category: EProductCategory.LAMP,
        brand: {
          id: "",
          avatar: { url: "" },
          name: "",
          category: EBrandCategory.LAMP,
        },
      });
    } else {
      setSelectedProduct(null);
    }
  }, [open, lamp]);

  const productName = draft.product?.name || "";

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
      title="Характеристики лампы"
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
            icon={<LampIcon />}
            addText={selectedProduct ? "Заменить продукт" : "Выбрать продукт"}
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
            productCategory={EProductCategory.LAMP}
            brandCategory={EBrandCategory.LAMP}
          />
        </AntdForm.Item>

        {selectedProduct ? (
          <AntdForm.Item label={<span style={labelStyle}>Название</span>} style={itemStyle}>
            <Typography.Text type={productName ? undefined : "secondary"}>
              {productName || "Выберите продукт"}
            </Typography.Text>
          </AntdForm.Item>
        ) : (
          <AntdForm.Item label={<span style={labelStyle}>Название</span>} style={itemStyle}>
            <Input
              value={draft.product?.name ?? ""}
              placeholder="Например: Mars Hydro TS 1000"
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
        )}

        <AntdForm.Item label={<span style={labelStyle}>Тип лампы</span>} style={itemStyle}>
          <Select
            value={draft.type}
            placeholder="Выберите тип"
            style={{ width: "100%" }}
            disabled={isLoading}
            allowClear
            options={LAMP_TYPE_OPTIONS}
            onChange={v => {
              setDraft(prev => ({
                ...prev,
                type: v as ELampType | undefined,
              }));
            }}
          />
        </AntdForm.Item>

        <AntdForm.Item label={<span style={labelStyle}>Мощность (Вт)</span>} style={itemStyle}>
          <InputNumber
            value={draft.wattage}
            placeholder="Например: 100"
            style={{ width: "100%" }}
            disabled={isLoading}
            min={0}
            onChange={v => {
              setDraft(prev => ({
                ...prev,
                wattage: v == null ? undefined : Number(v),
              }));
            }}
          />
        </AntdForm.Item>

        <Row gutter={8}>
          <Col span={8}>
            <AntdForm.Item label={<span style={labelStyle}>Ширина (мм)</span>} style={itemStyle}>
              <InputNumber
                value={draft.width}
                placeholder="300"
                style={{ width: "100%" }}
                disabled={isLoading}
                min={1}
                onChange={v => {
                  setDraft(prev => ({
                    ...prev,
                    width: v == null ? undefined : Number(v),
                  }));
                }}
              />
            </AntdForm.Item>
          </Col>
          <Col span={8}>
            <AntdForm.Item label={<span style={labelStyle}>Длина (мм)</span>} style={itemStyle}>
              <InputNumber
                value={draft.length}
                placeholder="300"
                style={{ width: "100%" }}
                disabled={isLoading}
                min={1}
                onChange={v => {
                  setDraft(prev => ({
                    ...prev,
                    length: v == null ? undefined : Number(v),
                  }));
                }}
              />
            </AntdForm.Item>
          </Col>
          <Col span={8}>
            <AntdForm.Item label={<span style={labelStyle}>Толщина (мм)</span>} style={itemStyle}>
              <InputNumber
                value={draft.thickness}
                placeholder="50"
                style={{ width: "100%" }}
                disabled={isLoading}
                min={1}
                onChange={v => {
                  setDraft(prev => ({
                    ...prev,
                    thickness: v == null ? undefined : Number(v),
                  }));
                }}
              />
            </AntdForm.Item>
          </Col>
        </Row>

        <AntdForm.Item label={<span style={labelStyle}>Кол-во</span>} style={itemStyle}>
          <InputNumber
            value={draft.count ?? 1}
            placeholder="Например: 1"
            min={1}
            style={{ width: "100%" }}
            disabled={isLoading}
            onChange={v => {
              setDraft(prev => ({
                ...prev,
                count: v == null ? 1 : Number(v),
              }));
            }}
          />
        </AntdForm.Item>
      </AntdForm>
    </Modal>
  );
};
