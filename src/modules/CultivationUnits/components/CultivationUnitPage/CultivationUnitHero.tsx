import React from "react";

import { CameraOutlined, DeleteOutlined, PictureOutlined } from "@ant-design/icons";
import { Button, Flex, Tag, Typography, Upload } from "antd";

import type { ICultivationUnitDetail } from "@/interfaces";
import type { ELocationStatus } from "@/interfaces";

import {
  getEnvironmentLabel,
  LOCATION_STATUS_LABELS,
  LOCATION_TYPE_LABELS,
} from "@/core/constants/locationDisplayLabels";
import { useCultivationUnitCoverPhoto } from "@/core/hooks";

interface CultivationUnitHeroProps {
  unit: ICultivationUnitDetail;
}

export const CultivationUnitHero: React.FC<CultivationUnitHeroProps> = ({ unit }) => {
  const { uploadCoverPhoto, removeCoverPhoto, isUploading } = useCultivationUnitCoverPhoto(
    unit.id,
    unit.current,
  );

  const status = unit.status as ELocationStatus;
  const environmentLabel = getEnvironmentLabel(unit.environment);
  const coverUrl = unit.coverPhoto?.url;

  return (
    <div
      style={{
        position: "relative",
        borderRadius: 12,
        overflow: "hidden",
        background: coverUrl
          ? `linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.55) 100%), url(${coverUrl}) center/cover no-repeat`
          : "linear-gradient(135deg, #f6ffed 0%, #e6f4ff 100%)",
        minHeight: 220,
      }}
    >
      <Flex
        vertical
        justify="flex-end"
        gap={10}
        style={{
          minHeight: 220,
          padding: 20,
          color: coverUrl ? "#fff" : undefined,
        }}
      >
        <Flex justify="space-between" align="flex-start" wrap gap={12}>
          <Flex vertical gap={8} style={{ minWidth: 0, flex: 1 }}>
            <Typography.Title level={3} style={{ margin: 0, color: "inherit" }}>
              {unit.name}
            </Typography.Title>
            <Flex gap={8} wrap>
              {unit.type ? <Tag>{LOCATION_TYPE_LABELS[unit.type] ?? unit.type}</Tag> : null}
              {environmentLabel ? <Tag color="blue">{environmentLabel}</Tag> : null}
              <Tag color={status === "active" ? "green" : "default"}>
                {LOCATION_STATUS_LABELS[status] ?? status}
              </Tag>
              {unit.taxonomyTags?.map(tag => (
                <Tag key={tag.id} color="purple">
                  {tag.label}
                </Tag>
              ))}
            </Flex>
          </Flex>

          <Flex gap={8} wrap>
            <Upload
              accept="image/*"
              showUploadList={false}
              beforeUpload={file => {
                void uploadCoverPhoto(file);
                return false;
              }}
            >
              <Button
                icon={<CameraOutlined />}
                loading={isUploading}
                style={coverUrl ? { background: "rgba(255,255,255,0.92)" } : undefined}
              >
                {coverUrl ? "Сменить фото" : "Добавить фото"}
              </Button>
            </Upload>
            {coverUrl ? (
              <Button
                danger
                icon={<DeleteOutlined />}
                loading={isUploading}
                onClick={() => void removeCoverPhoto()}
                style={{ background: "rgba(255,255,255,0.92)" }}
              >
                Удалить
              </Button>
            ) : null}
          </Flex>
        </Flex>

        {!coverUrl ? (
          <Flex align="center" gap={8} style={{ opacity: 0.75 }}>
            <PictureOutlined />
            <Typography.Text type="secondary">
              Добавьте заглавное фото — оно появится в шапке окружения
            </Typography.Text>
          </Flex>
        ) : null}
      </Flex>

    </div>
  );
};
