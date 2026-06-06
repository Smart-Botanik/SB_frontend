import { observer } from "mobx-react-lite";
import React, { useState } from "react";

import { NavLink } from "react-router-dom";

import { CalendarOutlined, EnvironmentOutlined, FileAddFilled, SettingOutlined, TeamOutlined } from "@ant-design/icons";
import { Button, Card, Skeleton, Image, Flex, Pagination, Tag, Typography } from "antd";
import classNames from "classnames";
import dayjs from "dayjs";

import styles from "./DiariesPage.module.scss";

import posterDefaultUrl from "@/assets/diary_default.png";
import { formatWateringTypeLabel } from "@/core/constants/wateringTypeLabels";
import { useDiaries } from "@/core/hooks";
import { routes } from "@/core/routing/routes";
import { CreateDiaryModal } from "@/modules/Diary/components/organisms/CreateDiaryModal";

const { Text, Paragraph } = Typography;

function formatPlantCountLabel(count: number): string {
  const n = Math.abs(count) % 100;
  const n1 = count % 10;
  if (n > 10 && n < 20) return `${count} растений`;
  if (n1 === 1) return `${count} растение`;
  if (n1 >= 2 && n1 <= 4) return `${count} растения`;
  return `${count} растений`;
}

function diaryCurrentTags(current: Record<string, unknown> | null | undefined) {
  if (!current) return [];

  const labels: Record<string, string> = {
    room_type: "Помещение",
  };

  return Object.entries(current)
    .filter(([key]) => key !== "provenance" && key !== "watering_type")
    .slice(0, 3)
    .map(([key, value]) => ({
      key,
      label: `${labels[key] ?? key}: ${String(value)}`,
    }));
}

function formatLocationTagLabel(name: string, wateringType?: string | null): string {
  const wateringLabel = formatWateringTypeLabel(wateringType);
  return wateringLabel ? `${name} · ${wateringLabel}` : name;
}

const DiariesLoading: React.FC = () => {
  const items = new Array(3).fill(null);

  return (
    <div className={styles.grid}>
      {items.map((_, index) => (
        <Skeleton.Node
          key={index}
          className={classNames(styles.cardSkeleton, styles.skeletonCell)}
          style={{
            height: "148px",
            width: "100%",
          }}
        />
      ))}
    </div>
  );
};

export const DiariesPage = observer(() => {
  const { diaries, isLoading, pagination, setPage } = useDiaries();
  const [createModalOpen, setCreateModalOpen] = useState(false);

  return (
    <div className={styles.pageRoot}>
      <div className={styles.toolbar}>
        <Button
          color="green"
          variant="solid"
          id="add-diary-btn"
          icon={<FileAddFilled />}
          onClick={() => setCreateModalOpen(true)}
        >
          Добавить дневник
        </Button>
      </div>
      <CreateDiaryModal open={createModalOpen} onClose={() => setCreateModalOpen(false)} />
      {isLoading && <DiariesLoading />}
      <div className={styles.listSection}>
        {!isLoading && (
          <div className={styles.grid}>
            {diaries?.map(diary => {
              const displayTitle = diary.title?.trim() || "Без названия";
              const currentTags = diaryCurrentTags(diary.current);
              return (
                <div className={styles.gridCell} key={diary.id}>
                  <NavLink to={routes.diary(diary.id)} className={styles.cardLink}>
                    <Card className={styles.diaryCard} variant="borderless" hoverable>
                      <div className={styles.cardInner}>
                        <div className={styles.thumbWrap}>
                          <Image
                            className={styles.thumb}
                            src={diary.poster?.url || posterDefaultUrl}
                            alt=""
                            preview={false}
                          />
                        </div>
                        <div className={styles.cardBody}>
                          <Text strong className={styles.cardTitle} ellipsis={{ tooltip: displayTitle }}>
                            {displayTitle}
                          </Text>
                          <div className={styles.metaRow}>
                            <span className={styles.metaItem}>
                              <CalendarOutlined className={styles.metaIcon} />
                              {dayjs(diary.createdAt).format("D MMM YYYY")}
                            </span>
                            <span className={styles.metaItem}>
                              <TeamOutlined className={styles.metaIcon} />
                              {formatPlantCountLabel(diary.plantCount)}
                            </span>
                          </div>
                          <Paragraph type="secondary" className={styles.excerpt} ellipsis={{ rows: 2 }}>
                            {diary.description?.trim() || "—"}
                          </Paragraph>
                          {currentTags.length > 0 ? (
                            <div className={styles.currentRow}>
                              <SettingOutlined className={styles.tagsIcon} />
                              <Flex wrap="wrap" gap={6}>
                                {currentTags.map(item => (
                                  <Tag key={item.key} className={styles.currentTag}>
                                    {item.label}
                                  </Tag>
                                ))}
                              </Flex>
                            </div>
                          ) : null}
                          {(diary.locations ?? []).length > 0 ? (
                            <div className={styles.tagsRow}>
                              <EnvironmentOutlined className={styles.tagsIcon} />
                              <Flex wrap="wrap" gap={6}>
                                {(diary.locations ?? []).map(loc => (
                                  <Tag key={loc.id} className={styles.locTag}>
                                    {formatLocationTagLabel(loc.name, loc.wateringType)}
                                  </Tag>
                                ))}
                              </Flex>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </Card>
                  </NavLink>
                </div>
              );
            })}
          </div>
        )}

        <Flex justify="end" className={styles.paginationRow}>
          <Pagination
            pageSize={pagination.pageSize}
            current={pagination.page}
            total={pagination.total}
            size="small"
            showSizeChanger={false}
            onChange={setPage}
          />
        </Flex>
      </div>
    </div>
  );
});
