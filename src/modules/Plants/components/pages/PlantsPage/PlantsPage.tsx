import React from "react";

import { useNavigate } from "react-router-dom";

import { PlusOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Flex,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  Space,
  Typography,
  message,
} from "antd";

import type { IProduct } from "@/interfaces/IProduct";

import { useCleanCreatePlantMutation, useReadPlantsQuery } from "@/core/api";
import { EBrandCategory, EPlantPeriod, EPotType, EProductCategory } from "@/core/enums";
import { routes } from "@/core/routing/routes";
import { ProductsModal } from "@/modules/Modals";

type TPlantListItem = {
  id: string;
  title?: string;
  product?: { name?: string };
  current_location?: { name: string };
  diaryId?: string;
  current?: Record<string, unknown>;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const extractCurrentInfo = (
  current: Record<string, unknown> | undefined
): Array<{ label: string; value: string }> => {
  if (!current) return [];
  const out: Array<{ label: string; value: string }> = [];
  const period = current.period;
  const potSize = current.potSize;
  const potType = current.potType;
  const state = current.state;

  if (typeof period === "string" && period) {
    out.push({ label: "Период", value: period });
  }
  if (typeof potType === "string" && potType) {
    out.push({ label: "Горшок", value: potType });
  }
  if (typeof potSize === "number" || typeof potSize === "string") {
    out.push({ label: "Объём", value: String(potSize) });
  }
  if (isRecord(state)) {
    const size = state.size;
    if (typeof size === "number" || typeof size === "string") {
      out.push({ label: "Размер", value: String(size) });
    }
  }

  return out;
};

export const PlantsPage: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm<{
    name: string;
    productId?: string;
    potSize?: number;
    potType?: EPotType;
    period?: EPlantPeriod;
  }>();
  const [isCreateOpen, setIsCreateOpen] = React.useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = React.useState(false);
  const [selectedProduct, setSelectedProduct] = React.useState<IProduct | null>(null);
  const [createPlant, { isLoading: isCreating }] = useCleanCreatePlantMutation();
  const { data: plants = [], isLoading } = useReadPlantsQuery();

  const openCreateModal = () => setIsCreateOpen(true);
  const closeCreateModal = () => {
    setIsCreateOpen(false);
    setIsProductModalOpen(false);
    setSelectedProduct(null);
    form.resetFields();
  };

  const handleCreatePlant = async () => {
    try {
      const values = await form.validateFields();
      await createPlant({
        input: {
          name: values.name.trim(),
        },
      }).unwrap();
      message.success("Растение добавлено");
      closeCreateModal();
    } catch (error) {
      if (error && typeof error === "object" && "errorFields" in error) {
        return;
      }
      message.error("Не удалось добавить растение");
    }
  };

  const handleSelectProduct = (product: IProduct) => {
    setSelectedProduct(product);
    form.setFieldValue("productId", product.id);
    setIsProductModalOpen(false);
  };

  return (
    <div style={{ padding: 24 }}>
      <Flex justify="space-between" align="center" style={{ marginBottom: 16 }}>
        <Typography.Title level={4} style={{ margin: 0 }}>
          Растения
        </Typography.Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreateModal}>
          Добавить растение
        </Button>
      </Flex>

      {isLoading ? (
        <Typography.Text>Загрузка...</Typography.Text>
      ) : plants.length === 0 ? (
        <Typography.Text type="secondary">Растения не найдены</Typography.Text>
      ) : (
        <Flex vertical gap={18}>
          {(plants as TPlantListItem[]).map(plant => (
            <Card
              key={plant.id}
              bodyStyle={{ padding: "8px" }}
              style={{ width: "100%", cursor: "pointer" }}
              onClick={() => {
                navigate(routes.plantPublic(plant.id));
              }}
            >
              <Typography.Text strong>
                {plant.title ?? plant.product?.name ?? "Растение"}
              </Typography.Text>
              {plant.current_location ? (
                <div style={{ marginTop: 4 }}>
                  <Typography.Text type="secondary">
                    Место: {plant.current_location.name}
                  </Typography.Text>
                </div>
              ) : null}
              {extractCurrentInfo(plant.current).length > 0 ? (
                <Flex wrap gap={8} style={{ marginTop: 8 }}>
                  {extractCurrentInfo(plant.current).map(info => (
                    <Typography.Text key={info.label} type="secondary">
                      {info.label}: {info.value}
                    </Typography.Text>
                  ))}
                </Flex>
              ) : null}
            </Card>
          ))}
        </Flex>
      )}

      <Modal
        title="Новое растение"
        open={isCreateOpen}
        onCancel={closeCreateModal}
        onOk={handleCreatePlant}
        okText="Создать"
        cancelText="Отмена"
        confirmLoading={isCreating}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Название"
            rules={[
              { required: true, message: "Введите название" },
              { min: 2, message: "Минимум 2 символа" },
            ]}
          >
            <Input placeholder="Например: OG Kush #1" maxLength={120} />
          </Form.Item>

          <Form.Item name="productId" label="Продукт (опционально)">
            <Space direction="vertical" size={8} style={{ width: "100%" }}>
              <Flex align="center" justify="space-between" gap={8}>
                <Typography.Text type={selectedProduct ? undefined : "secondary"}>
                  {selectedProduct ? selectedProduct.name : "Продукт не выбран"}
                </Typography.Text>
                <Space>
                  {selectedProduct && (
                    <Button
                      onClick={() => {
                        setSelectedProduct(null);
                        form.setFieldValue("productId", undefined);
                      }}
                    >
                      Очистить
                    </Button>
                  )}
                  <Button onClick={() => setIsProductModalOpen(true)}>Выбрать продукт</Button>
                </Space>
              </Flex>
            </Space>
          </Form.Item>

          <Form.Item name="potSize" label="Объем горшка, л (опционально)">
            <InputNumber
              style={{ width: "100%" }}
              placeholder="Например: 11"
              min={0}
              step={0.1}
            />
          </Form.Item>

          <Form.Item name="potType" label="Тип горшка (опционально)">
            <Select
              allowClear
              placeholder="Выберите тип горшка"
              options={[
                { value: EPotType.GROW_BAG, label: "Grow Bag" },
                { value: EPotType.AIR_POT, label: "Air Pot" },
                { value: EPotType.STANDART, label: "Standart" },
                { value: EPotType.PLASTIC, label: "Plastic" },
              ]}
            />
          </Form.Item>

          <Form.Item name="period" label="Период (опционально)">
            <Select
              allowClear
              placeholder="Выберите период"
              options={[
                { value: EPlantPeriod.GERM, label: "germination" },
                { value: EPlantPeriod.VEGA, label: "vega" },
                { value: EPlantPeriod.BLOOM, label: "bloom" },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>

      {isProductModalOpen && (
        <ProductsModal
          title="Выбрать продукт"
          productCategory={EProductCategory.SEED}
          brandCategory={EBrandCategory.BREADER}
          open={isProductModalOpen}
          onSelect={handleSelectProduct}
          onCancel={() => setIsProductModalOpen(false)}
        />
      )}
    </div>
  );
};
