import React, { useEffect, useMemo, useState } from "react";

import { AppstoreOutlined, BorderOuterOutlined, BoxPlotOutlined } from "@ant-design/icons";
import { Button, Col, Form as AntdForm, Input, InputNumber, Row, Typography } from "antd";

import type {
  ELocationSubType,
  ILocationSpecsArea,
  ILocationSpecsEnclosure,
  ILocationSpecsSpace,
  IProduct,
} from "@/interfaces";

import { EBrandCategory, EProductCategory } from "@/core/enums";
import { ProductsBar } from "@/modules/Diary/components/organisms/ProductsBar";

interface LocationSpecsEnsureBlocksProps {
  subType?: ELocationSubType;
  isLoading?: boolean;

  enclosureBlock: ILocationSpecsEnclosure | null;
  spaceBlock: ILocationSpecsSpace | null;
  areaBlock: ILocationSpecsArea | null;

  setEnclosureBlock: (block: ILocationSpecsEnclosure | null) => void;
  setSpaceBlock: (block: ILocationSpecsSpace | null) => void;
  setAreaBlock: (block: ILocationSpecsArea | null) => void;

  ensureEnclosureBlock: () => void;
  ensureSpaceBlock: () => void;
  ensureAreaBlock: () => void;
}

export const LocationSpecsEnsureBlocks: React.FC<LocationSpecsEnsureBlocksProps> = ({
  subType,
  isLoading,
  enclosureBlock,
  spaceBlock,
  areaBlock,
  setEnclosureBlock,
  setSpaceBlock,
  setAreaBlock,
  ensureEnclosureBlock,
  ensureSpaceBlock,
  ensureAreaBlock,
}) => {
  const [selectedEnclosureProduct, setSelectedEnclosureProduct] = useState<IProduct | null>(null);

  useEffect(() => {
    const name = (enclosureBlock?.product ?? "").trim();
    if (!name) {
      setSelectedEnclosureProduct(null);
      return;
    }
    setSelectedEnclosureProduct({
      id: `custom-${name}`,
      name,
      avatar: { url: "" },
      category: EProductCategory.TENT,
      brand: {
        id: "",
        avatar: { url: "" },
        name: "",
        category: EBrandCategory.TENT,
      },
    });
  }, [enclosureBlock?.product]);

  const enclosureProductItems = useMemo(() => {
    if (!selectedEnclosureProduct) return [];

    return [
      <ProductsBar.Item
        key={selectedEnclosureProduct.id}
        item={selectedEnclosureProduct}
        onRemove={() => {
          setSelectedEnclosureProduct(null);
          if (!enclosureBlock) return;
          setEnclosureBlock({
            ...enclosureBlock,
            product: "",
          });
        }}
      />,
    ];
  }, [enclosureBlock, selectedEnclosureProduct, setEnclosureBlock]);

  if (
    subType === "indoor_growbox" ||
    subType === "indoor_cabinet" ||
    subType === "indoor_pc_case"
  ) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <Typography.Text strong>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <BoxPlotOutlined />
              Корпус/Шкаф
            </span>
          </Typography.Text>
          <Button danger type="link" disabled={isLoading} onClick={() => setEnclosureBlock(null)}>
            Удалить
          </Button>
        </div>

        {!enclosureBlock ? (
          <Button disabled={isLoading} onClick={ensureEnclosureBlock}>
            Добавить характеристики
          </Button>
        ) : (
          <>
            <AntdForm.Item label="Продукт" style={{ marginBottom: 8 }}>
              <ProductsBar
                disabled={isLoading}
                icon={<BoxPlotOutlined />}
                addText={selectedEnclosureProduct ? "Заменить продукт" : "Выбрать продукт"}
                items={enclosureProductItems}
                limit={1}
                onSelect={(item: IProduct) => {
                  setSelectedEnclosureProduct(item);
                  setEnclosureBlock({
                    ...enclosureBlock,
                    product: item.name,
                  });
                }}
                productCategory={EProductCategory.TENT}
                brandCategory={EBrandCategory.TENT}
              />
            </AntdForm.Item>

            {!selectedEnclosureProduct && (
              <AntdForm.Item label="Название" style={{ marginBottom: 8 }}>
                <Input
                  value={enclosureBlock.product ?? ""}
                  disabled={isLoading}
                  placeholder="Например: Secret Jardin Dark Room 90"
                  onChange={e =>
                    setEnclosureBlock({
                      ...enclosureBlock,
                      product: e.target.value,
                    })
                  }
                />
              </AntdForm.Item>
            )}

            <AntdForm.Item label="Мест для растений" style={{ marginBottom: 8 }}>
              <InputNumber
                value={enclosureBlock.capacity}
                onChange={v =>
                  setEnclosureBlock({
                    ...enclosureBlock,
                    capacity: v == null ? undefined : Number(v),
                  })
                }
                placeholder="Например: 4"
                min={0}
                style={{ width: "100%" }}
                disabled={isLoading}
              />
            </AntdForm.Item>

            <Row gutter={8}>
              <Col span={8}>
                <AntdForm.Item label="Ширина" style={{ marginBottom: 0 }}>
                  <InputNumber
                    value={enclosureBlock.width}
                    disabled={isLoading}
                    style={{ width: "100%" }}
                    min={0}
                    onChange={v =>
                      setEnclosureBlock({
                        ...enclosureBlock,
                        width: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </AntdForm.Item>
              </Col>
              <Col span={8}>
                <AntdForm.Item label="Высота" style={{ marginBottom: 0 }}>
                  <InputNumber
                    value={enclosureBlock.height}
                    disabled={isLoading}
                    style={{ width: "100%" }}
                    min={0}
                    onChange={v =>
                      setEnclosureBlock({
                        ...enclosureBlock,
                        height: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </AntdForm.Item>
              </Col>
              <Col span={8}>
                <AntdForm.Item label="Глубина" style={{ marginBottom: 0 }}>
                  <InputNumber
                    value={enclosureBlock.depth}
                    disabled={isLoading}
                    style={{ width: "100%" }}
                    min={0}
                    onChange={v =>
                      setEnclosureBlock({
                        ...enclosureBlock,
                        depth: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </AntdForm.Item>
              </Col>
            </Row>
          </>
        )}
      </div>
    );
  }

  if (subType === "indoor_room" || subType === "indoor_shelf") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <Typography.Text strong>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <AppstoreOutlined />
              Пространство
            </span>
          </Typography.Text>
          <Button danger type="link" disabled={isLoading} onClick={() => setSpaceBlock(null)}>
            Удалить
          </Button>
        </div>

        {!spaceBlock ? (
          <Button disabled={isLoading} onClick={ensureSpaceBlock}>
            Добавить характеристики
          </Button>
        ) : (
          <>
            <AntdForm.Item label="Мест для растений" style={{ marginBottom: 8 }}>
              <InputNumber
                value={spaceBlock.capacity}
                onChange={v =>
                  setSpaceBlock({
                    ...spaceBlock,
                    capacity: v == null ? undefined : Number(v),
                  })
                }
                placeholder="Например: 4"
                min={0}
                style={{ width: "100%" }}
                disabled={isLoading}
              />
            </AntdForm.Item>

            <Row gutter={8}>
              <Col span={8}>
                <AntdForm.Item label="Ширина" style={{ marginBottom: 0 }}>
                  <InputNumber
                    value={spaceBlock.width}
                    disabled={isLoading}
                    style={{ width: "100%" }}
                    min={0}
                    onChange={v =>
                      setSpaceBlock({
                        ...spaceBlock,
                        width: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </AntdForm.Item>
              </Col>
              <Col span={8}>
                <AntdForm.Item label="Высота" style={{ marginBottom: 0 }}>
                  <InputNumber
                    value={spaceBlock.height}
                    disabled={isLoading}
                    style={{ width: "100%" }}
                    min={0}
                    onChange={v =>
                      setSpaceBlock({
                        ...spaceBlock,
                        height: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </AntdForm.Item>
              </Col>
              <Col span={8}>
                <AntdForm.Item label="Глубина" style={{ marginBottom: 0 }}>
                  <InputNumber
                    value={spaceBlock.depth}
                    disabled={isLoading}
                    style={{ width: "100%" }}
                    min={0}
                    onChange={v =>
                      setSpaceBlock({
                        ...spaceBlock,
                        depth: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </AntdForm.Item>
              </Col>
            </Row>
          </>
        )}
      </div>
    );
  }

  if (subType === "outdoor_bed" || subType === "outdoor_soil") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <Typography.Text strong>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <BorderOuterOutlined />
              Площадь
            </span>
          </Typography.Text>
          <Button danger type="link" disabled={isLoading} onClick={() => setAreaBlock(null)}>
            Удалить
          </Button>
        </div>

        {!areaBlock ? (
          <Button disabled={isLoading} onClick={ensureAreaBlock}>
            Добавить характеристики
          </Button>
        ) : (
          <>
            <AntdForm.Item label="Мест для растений" style={{ marginBottom: 8 }}>
              <InputNumber
                value={areaBlock.capacity}
                onChange={v =>
                  setAreaBlock({
                    ...areaBlock,
                    capacity: v == null ? undefined : Number(v),
                  })
                }
                placeholder="Например: 4"
                min={0}
                style={{ width: "100%" }}
                disabled={isLoading}
              />
            </AntdForm.Item>
            <Row gutter={8}>
              <Col span={12}>
                <AntdForm.Item label="Ширина" style={{ marginBottom: 0 }}>
                  <InputNumber
                    value={areaBlock.width}
                    disabled={isLoading}
                    style={{ width: "100%" }}
                    min={0}
                    onChange={v =>
                      setAreaBlock({
                        ...areaBlock,
                        width: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </AntdForm.Item>
              </Col>
              <Col span={12}>
                <AntdForm.Item label="Глубина" style={{ marginBottom: 0 }}>
                  <InputNumber
                    value={areaBlock.depth}
                    disabled={isLoading}
                    style={{ width: "100%" }}
                    min={0}
                    onChange={v =>
                      setAreaBlock({
                        ...areaBlock,
                        depth: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </AntdForm.Item>
              </Col>
            </Row>
          </>
        )}
      </div>
    );
  }

  return null;
};
