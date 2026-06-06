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
  const [showSpaceDimensions, setShowSpaceDimensions] = useState(false);

  useEffect(() => {
    const productIdRaw = enclosureBlock?.product;
    const productId =
      typeof productIdRaw === "string" ? productIdRaw.trim() : (productIdRaw?.documentId ?? "");
    if (!productId) {
      setSelectedEnclosureProduct(null);
      return;
    }
    setSelectedEnclosureProduct({
      id: productId,
      name: productId,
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
            Добавить гроубокс / шкаф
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
                    product: item.id,
                  });
                }}
                productCategory={EProductCategory.TENT}
                brandCategory={EBrandCategory.TENT}
              />
            </AntdForm.Item>

            <Row gutter={8}>
              <Col span={8}>
                <AntdForm.Item label="Ширина, см" style={{ marginBottom: 0 }}>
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
                <AntdForm.Item label="Высота, см" style={{ marginBottom: 0 }}>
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
                <AntdForm.Item label="Глубина, см" style={{ marginBottom: 0 }}>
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
    const hasSpaceDimensions = !!(spaceBlock?.width || spaceBlock?.height || spaceBlock?.depth);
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
            {showSpaceDimensions || hasSpaceDimensions ? (
              <Row gutter={8}>
                <Col span={8}>
                  <AntdForm.Item label="Ширина, см" style={{ marginBottom: 0 }}>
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
                  <AntdForm.Item label="Высота, см" style={{ marginBottom: 0 }}>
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
                  <AntdForm.Item label="Глубина, см" style={{ marginBottom: 0 }}>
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
            ) : (
              <Button disabled={isLoading} onClick={() => setShowSpaceDimensions(true)}>
                Добавить размеры
              </Button>
            )}
          </>
        )}
      </div>
    );
  }

  if (
    subType === "outdoor_bed" ||
    subType === "outdoor_soil" ||
    subType === "outdoor_pot" ||
    subType === "greenhouse_classic" ||
    subType === "greenhouse_tunnel"
  ) {
    const areaTitleBySubType: Partial<Record<ELocationSubType, string>> = {
      outdoor_pot: "Площадь размещения",
      greenhouse_classic: "Площадь теплицы",
      greenhouse_tunnel: "Площадь туннеля",
    };
    const areaTitle = (subType && areaTitleBySubType[subType]) ?? "Площадь";

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <Typography.Text strong>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <BorderOuterOutlined />
              {areaTitle}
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
            <Row gutter={8}>
              <Col span={12}>
                <AntdForm.Item label="Ширина, см" style={{ marginBottom: 0 }}>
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
                <AntdForm.Item label="Глубина, см" style={{ marginBottom: 0 }}>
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
