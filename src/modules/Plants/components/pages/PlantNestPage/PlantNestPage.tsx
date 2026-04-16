import React from "react";

import { Button, Card, Typography } from "antd";
import { useParams, useNavigate } from "react-router-dom";

import { NestPlantEventsMvpPanel } from "@/modules/Plants/components/NestPlantEventsMvp";
import { routes } from "@/core/routing/routes";

export const PlantNestPage: React.FC = () => {
  const { plantId } = useParams<{ plantId: string }>();
  const navigate = useNavigate();

  if (!plantId) {
    return null;
  }

  return (
    <div style={{ padding: 24 }}>
      <Button onClick={() => navigate(routes.plants())} style={{ marginBottom: 16 }}>
        Назад к списку растений
      </Button>
      <Card title={`Растение ${plantId}`} style={{ marginBottom: 16 }}>
        <Typography.Paragraph type="secondary">
          Это Nest-страница растения. Идентификатор: <code>{plantId}</code>
        </Typography.Paragraph>
      </Card>
      <NestPlantEventsMvpPanel nestPlantId={plantId} />
    </div>
  );
};

