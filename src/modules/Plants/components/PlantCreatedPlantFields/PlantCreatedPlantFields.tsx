import React from "react";

import { UxSelectedProductCard } from "@growing/ui";
import { Card, Form, Input, Typography } from "antd";

import { PLANT_VARIETY_PICKER_LABELS } from "@/core/constants/plantVarietyPickerLabels";
import {
  PlantCreatedDatePeriodFields,
  PlantCreatedGroupCard,
  PlantCreatedPotBedFields,
} from "@/modules/Plants/components/PlantCreatedSetupFields";

const COMPACT_FORM_ITEM_STYLE = { marginBottom: 8 };
const FORM_CARD_STYLE = {
  boxShadow: "0 4px 14px rgba(15, 23, 42, 0.08)",
  borderColor: "#eef2f7",
};

export type PlantCreatedPlantFieldsProps = {
  enabled?: boolean;
  disabled?: boolean;
  sessionScope?: string;
  plantName: string;
  onPlantNameChange: (name: string) => void;
  productLabel: string;
  productAvatarUrl: string;
  productSubtitle: string;
  productContentLabels: string[];
  productCardLabels: React.ComponentProps<typeof UxSelectedProductCard>["labels"];
  onChooseProduct: () => void;
  onClearProduct: () => void;
  showNameField?: boolean;
};

export const PlantCreatedPlantFields: React.FC<PlantCreatedPlantFieldsProps> = ({
  enabled = true,
  disabled = false,
  sessionScope,
  plantName,
  onPlantNameChange,
  productLabel,
  productAvatarUrl,
  productSubtitle,
  productContentLabels,
  productCardLabels,
  onChooseProduct,
  onClearProduct,
  showNameField = true,
}) => (
  <>
    <Card
      size="small"
      title="Параметры растения"
      styles={{ body: { padding: 12 } }}
      style={{ ...FORM_CARD_STYLE, marginBottom: 12 }}
    >
      {showNameField ? (
        <Form.Item label="Название" required style={COMPACT_FORM_ITEM_STYLE}>
          <Input
            size="small"
            id="plant-name-input"
            name="name"
            value={plantName}
            placeholder="Название растения"
            disabled={disabled}
            onChange={event => onPlantNameChange(event.target.value)}
          />
        </Form.Item>
      ) : null}

      <Typography.Text strong style={{ display: "block", marginTop: 2, marginBottom: 4 }}>
        {PLANT_VARIETY_PICKER_LABELS.sectionTitle}
      </Typography.Text>
      <Form.Item style={COMPACT_FORM_ITEM_STYLE}>
        <UxSelectedProductCard
          labels={productCardLabels}
          name={productLabel}
          subtitle={productSubtitle || undefined}
          contentLabels={productContentLabels.length > 0 ? productContentLabels : undefined}
          avatarUrl={productAvatarUrl || undefined}
          disabled={disabled}
          size="compact"
          onChoose={onChooseProduct}
          onClear={onClearProduct}
        />
      </Form.Item>
    </Card>

    <PlantCreatedGroupCard title="Дата посадки">
      <PlantCreatedDatePeriodFields enabled={enabled} disabled={disabled} sessionScope={sessionScope} />
    </PlantCreatedGroupCard>

    <PlantCreatedGroupCard title="Горшок и грядка">
      <PlantCreatedPotBedFields enabled={enabled} disabled={disabled} sessionScope={sessionScope} />
    </PlantCreatedGroupCard>
  </>
);
