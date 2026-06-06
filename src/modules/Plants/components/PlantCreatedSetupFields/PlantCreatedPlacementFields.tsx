import React, { useState } from "react";

import { BookOutlined } from "@ant-design/icons";
import { Form, Select } from "antd";

import {
  PlantCreatedExpandedSection,
  PLANT_CREATED_SECTION_CONTROL_SIZE,
  PLANT_CREATED_SECTION_FORM_ITEM_STYLE,
} from "./PlantCreatedExpandedSection";
import {
  PLANT_CREATED_SECTION_ICON_COLORS,
  PlantCreatedPlacementMinusIcon,
  PlantCreatedSectionToggleButton,
} from "./PlantCreatedSectionToggleButton";

const COMPACT_FORM_ITEM_STYLE = PLANT_CREATED_SECTION_FORM_ITEM_STYLE;

export type PlantCreatedPlacementFieldsProps = {
  diaryId: string;
  groupId: string;
  diaryOptions: Array<{ value: string; label: string }>;
  groupOptions: Array<{ value: string; label: string }>;
  disabled?: boolean;
  onDiaryChange: (diaryId: string) => void;
  onGroupChange: (groupId: string) => void;
  onClear: () => void;
};

function hasPlacement(diaryId: string, groupId: string): boolean {
  return Boolean(diaryId.trim() || groupId.trim());
}

export const PlantCreatedPlacementFields: React.FC<PlantCreatedPlacementFieldsProps> = ({
  diaryId,
  groupId,
  diaryOptions,
  groupOptions,
  disabled = false,
  onDiaryChange,
  onGroupChange,
  onClear,
}) => {
  const [showPlacement, setShowPlacement] = useState(() => hasPlacement(diaryId, groupId));

  const togglePlacement = () => {
    if (showPlacement) {
      onClear();
      setShowPlacement(false);
      return;
    }
    setShowPlacement(true);
  };

  return (
    <>
      <PlantCreatedSectionToggleButton
        expanded={showPlacement}
        onClick={togglePlacement}
        addLabel="Указать дневник или группу"
        removeLabel="Удалить размещение"
        accent="placement"
        disabled={disabled}
        icon={<BookOutlined style={{ fontSize: 18, color: PLANT_CREATED_SECTION_ICON_COLORS.placement }} />}
        removeIcon={
          <PlantCreatedPlacementMinusIcon color={PLANT_CREATED_SECTION_ICON_COLORS.placement} />
        }
      />

      {showPlacement ? (
        <PlantCreatedExpandedSection>
          <Form.Item label="Дневник" style={COMPACT_FORM_ITEM_STYLE}>
            <Select
              size={PLANT_CREATED_SECTION_CONTROL_SIZE}
              allowClear
              placeholder="Без дневника"
              value={diaryId || undefined}
              disabled={disabled}
              options={diaryOptions}
              onChange={value => onDiaryChange(value ?? "")}
              style={{ width: "100%" }}
            />
          </Form.Item>

          <Form.Item label="Группа" style={COMPACT_FORM_ITEM_STYLE}>
            <Select
              size={PLANT_CREATED_SECTION_CONTROL_SIZE}
              allowClear
              placeholder="Без группы"
              value={groupId || undefined}
              disabled={disabled}
              options={groupOptions}
              onChange={value => onGroupChange(value ?? "")}
              style={{ width: "100%" }}
            />
          </Form.Item>
        </PlantCreatedExpandedSection>
      ) : null}
    </>
  );
};
