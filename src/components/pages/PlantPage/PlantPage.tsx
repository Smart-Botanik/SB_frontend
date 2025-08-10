import React, { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { Button, Col, Row, List, Tag, Breadcrumb } from "antd";
import classNames from "classnames";
import dayjs from "dayjs";

import { NoteForm, PlantForm } from "@/organisms";
import { AppLayout } from "@/templates";

import { useAppRouter, usePlant } from "@/hooks";
import { calcDayCount } from "@/utils";
import { DATE_FORMAT } from "@/constants";
import { matchPlantPage, matchNotePage } from "@/utils";

import css from "./PlantPage.module.scss";

export const PlantPage: React.FC = () => {
  const { plantId, noteId } = useParams();
  const location = useLocation();
  const { plant } = usePlant();

  const {
    goToNotePage,
    goToCreateNotePage,
    goToViewPlantPage,
    goToPlantsPage,
  } = useAppRouter();
  const activeNoteId = noteId;
  const isPlantPage = matchPlantPage(location.pathname);
  const isNotePage = matchNotePage(location.pathname);

  useEffect(() => {
    if (!plantId) {
      goToPlantsPage();
    }
  }, [goToPlantsPage, plantId]);

  return (
    <AppLayout>
      <Breadcrumb
        style={{
          padding: "0 8px 8px",
        }}
        items={[
          {
            title: "Список растений",
            onClick: (e) => {
              e.preventDefault();
              goToPlantsPage();
            },
            href: "",
          },
          {
            title: plant?.title,
            onClick: (e) => {
              e.preventDefault();
              goToViewPlantPage();
            },
            href: "",
          },
        ]}
      />
      <Row gutter={[20, 0]}>
        <Col span={7} className={css.sideBarWrapper}>
          <List
            size="small"
            footer={
              <Button
                block
                color="green"
                type="text"
                className={css.addButton}
                onClick={() => goToCreateNotePage()}
              >
                Добавить
              </Button>
            }
            className={css.list}
            bordered
            dataSource={plant?.notes || []}
            renderItem={(item, index) => {
              const firstDate = plant?.created;
              const secondDate = plant?.notes[index].created;
              const day = calcDayCount(firstDate, secondDate);

              return (
                <List.Item
                  onClick={() => goToNotePage(item.id)}
                  key={item.id}
                  className={classNames(
                    css.listItem,
                    activeNoteId === item.id && css.active
                  )}
                >
                  <div>{item.title}</div>
                  <div>
                    {dayjs(item.created).format(DATE_FORMAT)} - {day} День
                  </div>
                  <div>
                    {item.tags?.map((tag) => (
                      <Tag color={tag.color} className={css.tag} key={tag.id}>
                        {tag.title}
                      </Tag>
                    ))}
                  </div>
                </List.Item>
              );
            }}
          />
        </Col>
        <Col span={15}>
          {isPlantPage && <PlantForm />}
          {isNotePage && <NoteForm />}
        </Col>
      </Row>
    </AppLayout>
  );
};
