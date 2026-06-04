import React from "react";

/** Равные отступы сверху/снизу у полей внутри раскрытой секции. */
export const PLANT_CREATED_SECTION_FIELD_GAP_PX = 8;
export const PLANT_CREATED_SECTION_VERTICAL_PADDING_PX = 12;

const EXPANDED_SECTION_STYLE: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: PLANT_CREATED_SECTION_FIELD_GAP_PX,
  paddingTop: PLANT_CREATED_SECTION_VERTICAL_PADDING_PX,
  paddingBottom: PLANT_CREATED_SECTION_VERTICAL_PADDING_PX,
  marginBottom: 8,
};

/** Form.Item внутри секции — без лишнего marginBottom (gap задаёт родитель). */
export const PLANT_CREATED_SECTION_FORM_ITEM_STYLE = { marginBottom: 0 };

export type PlantCreatedExpandedSectionProps = {
  children: React.ReactNode;
};

export const PlantCreatedExpandedSection: React.FC<PlantCreatedExpandedSectionProps> = ({
  children,
}) => <div style={EXPANDED_SECTION_STYLE}>{children}</div>;
