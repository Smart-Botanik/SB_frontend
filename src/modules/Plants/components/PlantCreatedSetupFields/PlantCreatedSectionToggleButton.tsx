import React from "react";

import { BookOutlined, CalendarOutlined, MinusOutlined, PlusOutlined } from "@ant-design/icons";

export type PlantCreatedSectionAccent = "pot" | "bed" | "placement" | "datePeriod";

const REMOVE_TEXT_COLOR = "#cf1322";

export const PLANT_CREATED_SECTION_ICON_COLORS: Record<PlantCreatedSectionAccent, string> = {
  pot: "#237804",
  bed: "#ad4e00",
  placement: "#0958d9",
  datePeriod: "#531dab",
};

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

type PlantCreatedSectionMinusIconProps = {
  color?: string;
  children: React.ReactNode;
  /** emoji-иконки чуть крупнее antd-иконок */
  variant?: "antd" | "emoji";
};

/** Базовая иконка секции с бейджем «минус» в режиме удаления. */
export const PlantCreatedSectionMinusIcon: React.FC<PlantCreatedSectionMinusIconProps> = ({
  color = "#531dab",
  children,
  variant = "antd",
}) => {
  const slotSize = variant === "emoji" ? 20 : 18;

  return (
    <span
      aria-hidden
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: slotSize,
        height: slotSize,
      }}
    >
      {children}
      <span
        style={{
          position: "absolute",
          right: -4,
          bottom: -3,
          width: 11,
          height: 11,
          borderRadius: "50%",
          background: "#fff",
          border: `1.5px solid ${color}`,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          color,
          lineHeight: 1,
        }}
      >
        <MinusOutlined style={{ fontSize: 7, fontWeight: 700 }} />
      </span>
    </span>
  );
};

export const PlantCreatedCalendarMinusIcon: React.FC<{ color?: string }> = ({
  color = PLANT_CREATED_SECTION_ICON_COLORS.datePeriod,
}) => (
  <PlantCreatedSectionMinusIcon color={color}>
    <CalendarOutlined style={{ fontSize: 18, color }} />
  </PlantCreatedSectionMinusIcon>
);

export const PlantCreatedPotMinusIcon: React.FC<{ color?: string }> = ({
  color = PLANT_CREATED_SECTION_ICON_COLORS.pot,
}) => (
  <PlantCreatedSectionMinusIcon color={color} variant="emoji">
    <span style={{ fontSize: 20, lineHeight: 1 }}>🪴</span>
  </PlantCreatedSectionMinusIcon>
);

export const PlantCreatedBedMinusIcon: React.FC<{ color?: string }> = ({
  color = PLANT_CREATED_SECTION_ICON_COLORS.bed,
}) => (
  <PlantCreatedSectionMinusIcon color={color} variant="emoji">
    <span style={{ fontSize: 20, lineHeight: 1 }}>🌱</span>
  </PlantCreatedSectionMinusIcon>
);

export const PlantCreatedPlacementMinusIcon: React.FC<{ color?: string }> = ({
  color = PLANT_CREATED_SECTION_ICON_COLORS.placement,
}) => (
  <PlantCreatedSectionMinusIcon color={color}>
    <BookOutlined style={{ fontSize: 18, color }} />
  </PlantCreatedSectionMinusIcon>
);

export type PlantCreatedSectionToggleButtonProps = {
  expanded: boolean;
  onClick: () => void;
  addLabel: string;
  removeLabel: string;
  icon: React.ReactNode;
  accent: PlantCreatedSectionAccent;
  disabled?: boolean;
  /** Иконка в expanded (по умолчанию — та же, что в collapsed). */
  removeIcon?: React.ReactNode;
};

const ACCENT_TOGGLE_BUTTON_STYLE: React.CSSProperties = {
  display: "block",
  width: "100%",
  marginBottom: 8,
  height: 44,
  padding: "0 14px",
  borderWidth: 1,
  borderStyle: "dashed",
  borderRadius: 8,
  fontWeight: 600,
  fontSize: 14,
  lineHeight: 1.2,
  boxSizing: "border-box",
};

export const PlantCreatedSectionToggleButton: React.FC<PlantCreatedSectionToggleButtonProps> = ({
  expanded,
  onClick,
  addLabel,
  removeLabel,
  icon,
  accent,
  disabled = false,
  removeIcon,
}) => {
  const palette = ACCENT_COLLAPSED[accent];
  const label = expanded ? removeLabel : addLabel;
  const textColor = expanded ? REMOVE_TEXT_COLOR : palette.color;
  const trailingIcon = expanded ? (
    <MinusOutlined style={{ fontSize: 14, opacity: 0.85, flexShrink: 0, color: REMOVE_TEXT_COLOR }} />
  ) : (
    <PlusOutlined style={{ fontSize: 14, opacity: 0.85, flexShrink: 0 }} />
  );
  const leadingIcon = expanded ? (removeIcon ?? icon) : icon;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={{
        ...ACCENT_TOGGLE_BUTTON_STYLE,
        borderColor: palette.borderColor,
        background: palette.background,
        color: textColor,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.55 : 1,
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
          {leadingIcon}
        </span>
        <span style={{ flex: 1, textAlign: "left" }}>{label}</span>
        {trailingIcon}
      </span>
    </button>
  );
};
