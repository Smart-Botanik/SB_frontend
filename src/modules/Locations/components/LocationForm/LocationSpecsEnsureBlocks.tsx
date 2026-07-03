import React, { useEffect, useState } from "react";

import { InputNumber, Select } from "antd";

import { LocationCompactProductField } from "./LocationCompactProductField";
import styles from "./LocationSpecsEnsureBlocks.module.scss";

import type {
  ELocationSubType,
  ILocationSpecsArea,
  ILocationSpecsEnclosure,
  ILocationSpecsSpace,
  IProduct,
} from "@/interfaces";

import { EBrandCategory, EProductCategory } from "@/core/enums";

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

function resolveProductId(product: ILocationSpecsEnclosure["product"]): string {
  if (!product) return "";
  if (typeof product === "string") return product.trim();
  return product.documentId?.trim() ?? "";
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
  const [showEnclosureDimensions, setShowEnclosureDimensions] = useState(false);
  const [showSpaceDimensions, setShowSpaceDimensions] = useState(false);
  const [showAreaDimensions, setShowAreaDimensions] = useState(false);

  useEffect(() => {
    const productId = resolveProductId(enclosureBlock?.product);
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

  if (
    subType === "indoor_growbox" ||
    subType === "indoor_cabinet" ||
    subType === "indoor_pc_case"
  ) {
    const hasEnclosureDimensions = !!(
      enclosureBlock?.width ||
      enclosureBlock?.height ||
      enclosureBlock?.depth
    );

    return (
      <div className={styles.section}>
        <div className={styles.header}>
          <div className={styles.headerLabels}>
            <span className={styles.sectionLabel}>Корпус / шкаф</span>
            {showEnclosureDimensions || hasEnclosureDimensions ? (
              <span className={styles.dimensionsHint}>Ш × В × Д</span>
            ) : null}
          </div>
          {enclosureBlock ? (
            <button
              type="button"
              className={styles.removeLink}
              disabled={isLoading}
              onClick={() => setEnclosureBlock(null)}
            >
              Удалить
            </button>
          ) : null}
        </div>

        {!enclosureBlock ? (
          <button
            type="button"
            className={styles.toggleLink}
            disabled={isLoading}
            onClick={ensureEnclosureBlock}
          >
            Добавить гроубокс / шкаф
          </button>
        ) : (
          <div className={styles.panel}>
            <LocationCompactProductField
              value={selectedEnclosureProduct}
              disabled={isLoading}
              onChange={item => {
                setSelectedEnclosureProduct(item);
                setEnclosureBlock({
                  ...enclosureBlock,
                  product: item?.id ?? "",
                });
              }}
            />

            {showEnclosureDimensions || hasEnclosureDimensions ? (
              <div className={styles.dimensionsGrid}>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>Ш, см</span>
                  <InputNumber
                    size="small"
                    value={enclosureBlock.width}
                    disabled={isLoading}
                    className={styles.input}
                    min={0}
                    onChange={v =>
                      setEnclosureBlock({
                        ...enclosureBlock,
                        width: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </label>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>В, см</span>
                  <InputNumber
                    size="small"
                    value={enclosureBlock.height}
                    disabled={isLoading}
                    className={styles.input}
                    min={0}
                    onChange={v =>
                      setEnclosureBlock({
                        ...enclosureBlock,
                        height: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </label>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>Г, см</span>
                  <InputNumber
                    size="small"
                    value={enclosureBlock.depth}
                    disabled={isLoading}
                    className={styles.input}
                    min={0}
                    onChange={v =>
                      setEnclosureBlock({
                        ...enclosureBlock,
                        depth: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </label>
              </div>
            ) : (
              <button
                type="button"
                className={styles.toggleLink}
                disabled={isLoading}
                onClick={() => setShowEnclosureDimensions(true)}
              >
                Добавить габариты
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  if (subType === "indoor_room" || subType === "indoor_shelf" || subType === "indoor_table") {
    const hasSpaceDimensions = !!(spaceBlock?.width || spaceBlock?.height || spaceBlock?.depth);

    return (
      <div className={styles.section}>
        <div className={styles.header}>
          <div className={styles.headerLabels}>
            <span className={styles.sectionLabel}>Пространство</span>
            {showSpaceDimensions || hasSpaceDimensions ? (
              <span className={styles.dimensionsHint}>Ш × В × Д</span>
            ) : null}
          </div>
          {spaceBlock ? (
            <button
              type="button"
              className={styles.removeLink}
              disabled={isLoading}
              onClick={() => setSpaceBlock(null)}
            >
              Удалить
            </button>
          ) : null}
        </div>

        {!spaceBlock ? (
          <button
            type="button"
            className={styles.toggleLink}
            disabled={isLoading}
            onClick={ensureSpaceBlock}
          >
            Добавить характеристики
          </button>
        ) : (
          <div className={styles.panel}>
            {showSpaceDimensions || hasSpaceDimensions ? (
              <div className={styles.dimensionsGrid}>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>Ш, см</span>
                  <InputNumber
                    size="small"
                    value={spaceBlock.width}
                    disabled={isLoading}
                    className={styles.input}
                    min={0}
                    onChange={v =>
                      setSpaceBlock({
                        ...spaceBlock,
                        width: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </label>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>В, см</span>
                  <InputNumber
                    size="small"
                    value={spaceBlock.height}
                    disabled={isLoading}
                    className={styles.input}
                    min={0}
                    onChange={v =>
                      setSpaceBlock({
                        ...spaceBlock,
                        height: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </label>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>Г, см</span>
                  <InputNumber
                    size="small"
                    value={spaceBlock.depth}
                    disabled={isLoading}
                    className={styles.input}
                    min={0}
                    onChange={v =>
                      setSpaceBlock({
                        ...spaceBlock,
                        depth: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </label>
              </div>
            ) : (
              <button
                type="button"
                className={styles.toggleLink}
                disabled={isLoading}
                onClick={() => setShowSpaceDimensions(true)}
              >
                Добавить габариты
              </button>
            )}
          </div>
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
    const hasAreaDimensions = !!(areaBlock?.width || areaBlock?.depth);

    return (
      <div className={styles.section}>
        <div className={styles.header}>
          <div className={styles.headerLabels}>
            <span className={styles.sectionLabel}>{areaTitle}</span>
            {showAreaDimensions || hasAreaDimensions ? (
              <span className={styles.dimensionsHint}>Ш × Д</span>
            ) : null}
          </div>
          {areaBlock ? (
            <button
              type="button"
              className={styles.removeLink}
              disabled={isLoading}
              onClick={() => setAreaBlock(null)}
            >
              Удалить
            </button>
          ) : null}
        </div>

        {!areaBlock ? (
          <button
            type="button"
            className={styles.toggleLink}
            disabled={isLoading}
            onClick={ensureAreaBlock}
          >
            Добавить характеристики
          </button>
        ) : (
          <div className={styles.panel}>
            {showAreaDimensions || hasAreaDimensions ? (
              <div className={styles.dimensionsGridArea}>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>Ш, см</span>
                  <InputNumber
                    size="small"
                    value={areaBlock.width}
                    disabled={isLoading}
                    className={styles.input}
                    min={0}
                    onChange={v =>
                      setAreaBlock({
                        ...areaBlock,
                        width: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </label>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>Г, см</span>
                  <InputNumber
                    size="small"
                    value={areaBlock.depth}
                    disabled={isLoading}
                    className={styles.input}
                    min={0}
                    onChange={v =>
                      setAreaBlock({
                        ...areaBlock,
                        depth: v == null ? undefined : Number(v),
                      })
                    }
                  />
                </label>
              </div>
            ) : (
              <button
                type="button"
                className={styles.toggleLink}
                disabled={isLoading}
                onClick={() => setShowAreaDimensions(true)}
              >
                Добавить габариты
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return null;
};
