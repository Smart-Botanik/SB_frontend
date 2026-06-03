import React from "react";

import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { Button } from "antd";

export type PlantCreatedSectionAccent = "pot" | "bed" | "placement" | "datePeriod";

const ACCENT_COLLAPSED: Record<
  PlantCreatedSectionAccent,
  { background: string; borderColor: string; color: string; iconBg: string }
> = {
  pot: {
    background: "linear-gradient(135deg, #f6ffed 0%, #d9f7be 55%, #b7eb8f 100%)",
    borderColor: "#73d13d",
    color: "#237804",
    iconBg: "rgba(35, 120, 4, 0.14)",
  },
  bed: {
    background: "linear-gradient(135deg, #fff7e6 0%, #ffe7ba 55%, #ffd591 100%)",
    borderColor: "#ffa940",
    color: "#ad4e00",
    iconBg: "rgba(173, 78, 0, 0.14)",
  },
  placement: {
    background: "linear-gradient(135deg, #e6f4ff 0%, #bae0ff 55%, #91caff 100%)",
    borderColor: "#4096ff",
    color: "#0958d9",
    iconBg: "rgba(9, 88, 217, 0.12)",
  },
  datePeriod: {
    background: "linear-gradient(135deg, #f9f0ff 0%, #efdbff 55%, #d3adf7 100%)",
    borderColor: "#9254de",
    color: "#531dab",
    iconBg: "rgba(83, 29, 171, 0.12)",
  },
};

export type PlantCreatedSectionToggleButtonProps = {
  expanded: boolean;
  onClick: () => void;
  addLabel: string;
  removeLabel: string;
  icon: React.ReactNode;
  accent: PlantCreatedSectionAccent;
  disabled?: boolean;
};

export const PlantCreatedSectionToggleButton: React.FC<PlantCreatedSectionToggleButtonProps> = ({
  expanded,
  onClick,
  addLabel,
  removeLabel,
  icon,
  accent,
  disabled = false,
}) => {
  const palette = ACCENT_COLLAPSED[accent];

  if (expanded) {
    return (
      <Button
        block
        size="middle"
        danger
        type="default"
        disabled={disabled}
        icon={<DeleteOutlined />}
        onClick={onClick}
        style={{ marginBottom: 8, height: 40 }}
      >
        {removeLabel}
      </Button>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={{
        display: "block",
        width: "100%",
        marginBottom: 8,
        height: 44,
        padding: "0 14px",
        borderWidth: 1,
        borderStyle: "dashed",
        borderColor: palette.borderColor,
        borderRadius: 8,
        background: palette.background,
        color: palette.color,
        fontWeight: 600,
        fontSize: 14,
        lineHeight: 1.2,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.55 : 1,
        boxSizing: "border-box",
      }}
    >
      <span
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          gap: 10,
          width: "100%",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 32,
            height: 32,
            borderRadius: 8,
            background: palette.iconBg,
            fontSize: 20,
            lineHeight: 1,
            flexShrink: 0,
          }}
        >
          {icon}
        </span>
        <span style={{ flex: 1, textAlign: "left" }}>{addLabel}</span>
        <PlusOutlined style={{ fontSize: 14, opacity: 0.85, flexShrink: 0 }} />
      </span>
    </button>
  );
};
