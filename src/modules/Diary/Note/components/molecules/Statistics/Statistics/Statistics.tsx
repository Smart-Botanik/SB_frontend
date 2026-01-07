import React, { useState } from "react";

import { useParams } from "react-router-dom";

import { DeleteOutlined, EditOutlined, EllipsisOutlined } from "@ant-design/icons";
import { Button, Flex, Typography, Image, Divider, Dropdown, Modal } from "antd";

import { Height } from "../Height";
import { Humidity } from "../Humidity";
import { LightSchdl } from "../LightSchdl";
import { Temp } from "../Temp";

import styles from "./Statistics.module.scss";

import type { INote } from "@/interfaces";

import CalendarIcon from "@/assets/calendar.svg?react";
import { useDeleteNoteMutation } from "@/core/api";
import { PeriodTag, Tag } from "@/core/components/atoms";
import { EPeriod } from "@/core/enums";
import { useAppRouter } from "@/core/hooks";
import { Separator } from "@/modules/Diary/Note/components";

// @todo

interface IStatisticsProps {
  activeNote: INote;
}

export const Statistics: React.FC<IStatisticsProps> = ({ activeNote }) => {
  const { goToEditNotePage } = useAppRouter();
  const { diaryId, plantId } = useParams();
  const statisticsShown = !!(activeNote.height || activeNote.humidity || activeNote.temperature);

  const [deleteNote, { isLoading: isDeleting }] = useDeleteNoteMutation();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleDelete = async () => {
    try {
      await deleteNote({ noteId: activeNote.id }).unwrap();
      setIsDeleteModalOpen(false);
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  };

  return (
    <Flex vertical>
      <Modal
        title="Удалить запись"
        open={isDeleteModalOpen}
        onOk={handleDelete}
        confirmLoading={isDeleting}
        onCancel={() => setIsDeleteModalOpen(false)}
        okText="Удалить"
        cancelText="Отмена"
        okButtonProps={{ danger: true }}
      >
        <p>Вы уверены, что хотите удалить эту запись?</p>
      </Modal>

      <Flex
        justify="space-between"
        align="start"
        vertical={false}
        style={{
          paddingTop: "0.35rem",
        }}
      >
        <Flex align="center" gap={16}>
          <div
            style={{
              width: "35px",
              height: "35px",
            }}
          >
            <CalendarIcon />
          </div>
          <Flex vertical align="start" gap={2}>
            <Typography.Title
              level={5}
              style={{
                margin: 0,
                fontSize: 12,
              }}
            >
              <Flex gap={6}>
                {activeNote.dayOrder && (
                  <Typography.Text>{activeNote.dayOrder} День.</Typography.Text>
                )}
                {activeNote.weekOrder && (
                  <Typography.Text>{activeNote.weekOrder} Неделя.</Typography.Text>
                )}
              </Flex>
            </Typography.Title>
            {/* {activeNote.status.period.toUpperCase()} */}
            <PeriodTag color={activeNote.period as EPeriod}>{activeNote.period}</PeriodTag>
            {/* Добавить отображение даты? (Дополнительный checkbox при создании) */}
            {/* {dayjs(activeNote.created).format("DD MMMM YYYY")} */}
          </Flex>
        </Flex>
        <Dropdown
          menu={{
            items: [
              {
                label: "Редактировать",
                key: "1",
                icon: <EditOutlined />,
                onClick: e => {
                  e.domEvent.preventDefault();
                  if (diaryId && plantId) {
                    goToEditNotePage(diaryId, plantId, activeNote.id);
                  }
                },
              },
              {
                label: "Удалить",
                key: "2",
                icon: <DeleteOutlined />,
                onClick: e => {
                  e.domEvent.preventDefault();
                  setIsDeleteModalOpen(true);
                },
              },
            ],
          }}
          trigger={["click"]}
        >
          <Button
            icon={<EllipsisOutlined />}
            type="text"
            size="small"
            onClick={e => {
              e.stopPropagation();
            }}
          />
        </Dropdown>
      </Flex>

      <Flex justify="center">
        {activeNote.poster && (
          <>
            <Separator className={styles.separator} />
            <Image
              width={180}
              src={activeNote.poster.url}
              onClick={e => {
                e.stopPropagation();
              }}
            />
          </>
        )}
      </Flex>
      {activeNote.description && (
        <>
          <Separator className={styles.separator} />
          <Typography.Paragraph
            style={{
              fontSize: "12px",
            }}
          >
            {activeNote.description}
          </Typography.Paragraph>
        </>
      )}
      {/* <Separator className={styles.separator} />
       */}

      {!!statisticsShown && (
        <>
          <Separator className={styles.separator}>Статистика</Separator>
          <Flex wrap className={styles.root}>
            {activeNote.height && <Height height={activeNote.height} />}
            {activeNote.humidity && <Humidity humidity={activeNote.humidity} />}
            {activeNote.lightSchedule && <LightSchdl lightSchedule={activeNote.lightSchedule} />}
            {activeNote.temperature?.value && <Temp temp={activeNote.temperature} />}
          </Flex>
        </>
      )}

      {!!activeNote?.watering?.length && (
        <div>
          <Separator className={styles.separator}>Полив</Separator>
          <Flex vertical gap={28}>
            {activeNote.watering.map(watering => {
              const nutrients = watering.nutrients;

              return (
                <Flex key={watering.id} gap={4} vertical>
                  <Typography.Text
                    style={{
                      fontSize: 14,
                    }}
                  >
                    {watering.createdAt}
                  </Typography.Text>

                  {nutrients.map(nutrient => {
                    console.log("nutrient", nutrient);

                    return (
                      <Flex gap={12} key={nutrient.id}>
                        {nutrient?.product?.avatar?.url && (
                          <img
                            alt={`nutrient name` + nutrient.product.name}
                            className={styles.nutrientBrandImg}
                            src={nutrient.product.avatar.url}
                          />
                        )}
                        <Flex
                          style={{
                            width: "100%",
                          }}
                          align="left"
                          vertical
                        >
                          <Typography.Text
                            strong
                            style={{
                              fontSize: 12,
                            }}
                          >
                            {nutrient.product?.name}
                          </Typography.Text>
                          {nutrient.amount?.value && (
                            <Flex gap={6} align="center" style={{ width: "90%" }}>
                              {/* <ChartLine percents={(nutrient / totalAmount) * 100} /> */}
                              <Typography.Text
                                style={{
                                  textWrap: "nowrap",
                                  fontSize: 12,
                                }}
                              >
                                {nutrient.amount?.value + "мл/л"}
                              </Typography.Text>
                            </Flex>
                          )}
                        </Flex>
                      </Flex>
                    );
                  })}

                  <Flex vertical>
                    <Typography.Text
                      strong
                      style={{
                        fontSize: 12,
                      }}
                    >
                      Компот:
                    </Typography.Text>
                    <Flex gap={12}>
                      {watering.solution?.ph?.value && (
                        <Typography.Text
                          style={{
                            fontSize: 12,
                          }}
                        >
                          PH: {watering.solution?.ph?.value}
                        </Typography.Text>
                      )}
                      {watering.solution?.tds?.value && (
                        <Typography.Text
                          style={{
                            fontSize: 12,
                          }}
                        >
                          PPM: {watering.solution?.tds?.value}
                        </Typography.Text>
                      )}
                      {watering.solution?.volume?.value && (
                        <Typography.Text
                          style={{
                            fontSize: 12,
                          }}
                        >
                          {watering.solution?.volume?.value} {watering.solution?.volume?.unit}
                        </Typography.Text>
                      )}
                    </Flex>
                  </Flex>

                  <Flex vertical>
                    <Typography.Text
                      strong
                      style={{
                        fontSize: 12,
                      }}
                    >
                      Дренаж:
                    </Typography.Text>
                    <Flex gap={12}>
                      {watering.drainage?.ph?.value && (
                        <Typography.Text
                          style={{
                            fontSize: 12,
                          }}
                        >
                          PH: {watering.drainage?.ph?.value}
                        </Typography.Text>
                      )}
                      {watering.drainage?.tds?.value && (
                        <Typography.Text
                          style={{
                            fontSize: 12,
                          }}
                        >
                          PPM: {watering.drainage?.tds?.value}
                        </Typography.Text>
                      )}
                      {watering.drainage?.volume?.value && (
                        <Typography.Text
                          style={{
                            fontSize: 12,
                          }}
                        >
                          {watering.drainage?.volume?.value} {watering.drainage?.volume?.unit}
                        </Typography.Text>
                      )}
                    </Flex>
                  </Flex>

                  <Divider
                    style={{
                      margin: "12px 0 ",
                    }}
                  />
                </Flex>
              );
            })}
          </Flex>
        </div>
      )}

      {!!activeNote.tags?.length && (
        <div className={styles.techniques}>
          <Separator className={styles.separator}>Теги</Separator>
          <Flex wrap gap={12}>
            {activeNote.tags.map(tag => (
              <Tag checked key={tag.id} icon={tag.icon.url} name={tag.name} />
            ))}
          </Flex>
        </div>
      )}
    </Flex>
  );
};
