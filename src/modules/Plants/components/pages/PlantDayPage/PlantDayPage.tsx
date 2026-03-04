import React, { useMemo } from "react";

import {
  ExperimentOutlined,
  HeartOutlined,
  RiseOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { Button, Card, Col, Image, Row, Spin, Tag, Timeline, Typography } from "antd";
import dayjs from "dayjs";

import { useParams } from "react-router-dom";

import { useAppRouter, usePlant } from "@/core/hooks";
import { useReadPlantEventsByDayQuery } from "@/core/api";
import { EPlantPeriod } from "@/core/enums";

import { DailyNutrientsTable } from "@/modules/Plants/components/DailyNutrientsTable";
import { DayHealthAlert } from "@/modules/Plants/components/DayHealthAlert";
import { E_TRAINING_LABELS } from "@/modules/Plants/components/PlantTimeline/constants";
import type {
  IPlantEvent,
  IWateringComponent,
  IEnvironmentComponent,
  ITrainingComponent,
  IMeasurementComponent,
  IHealthComponent,
  INoteComponent,
} from "@/interfaces";

const PERIOD_LABELS: Record<string, string> = {
  [EPlantPeriod.GERM]: "Проращивание",
  [EPlantPeriod.VEGA]: "Вегетация",
  [EPlantPeriod.BLOOM]: "Цветение",
  [EPlantPeriod.HARVEST]: "Урожай",
};

function getDayOrder(dateStr: string, startedAt: string | undefined): number | null {
  if (!startedAt) return null;
  const start = dayjs(startedAt).startOf("day");
  const cell = dayjs(dateStr).startOf("day");
  if (cell.isBefore(start)) return null;
  return cell.diff(start, "day") + 1;
}

const EVENT_TYPE_ICONS: Record<string, React.ReactNode> = {
  watering: "🚿",
  environment: "🌡",
  measurement: "📏",
  health: "🏥",
  note: "📝",
  training: "🌿",
};

function EventTimelineContent({ event }: { event: IPlantEvent }) {
  switch (event.type) {
    case "watering": {
      const p = event.payload as IWateringComponent;
      const vol = p.solution?.volume?.value ?? p.drainage?.volume?.value;
      const ph = p.solution?.ph?.value;
      return (
        <Typography.Text type="secondary">
          {vol != null && `${vol} л`}
          {ph != null && ` · pH ${ph}`}
        </Typography.Text>
      );
    }
    case "environment": {
      const p = event.payload as IEnvironmentComponent;
      return (
        <Typography.Text type="secondary">
          {p.temperature?.value != null && `${p.temperature.value}°C`}
          {p.humidity != null && ` · ${p.humidity}%`}
        </Typography.Text>
      );
    }
    case "measurement": {
      const p = event.payload as IMeasurementComponent;
      return <Typography.Text type="secondary">Высота: {p.height} см</Typography.Text>;
    }
    case "health": {
      const p = event.payload as IHealthComponent;
      return <Typography.Text type="secondary">{p.symptoms}</Typography.Text>;
    }
    case "note": {
      const p = event.payload as INoteComponent;
      return <Typography.Text type="secondary">{p.description ?? p.title}</Typography.Text>;
    }
    case "training": {
      const p = event.payload as ITrainingComponent;
      const label = E_TRAINING_LABELS[p.technique] ?? p.technique;
      return <Typography.Text type="secondary">{label}</Typography.Text>;
    }
    default:
      return <Typography.Text type="secondary">{event.type}</Typography.Text>;
  }
}

export const PlantDayPage: React.FC = () => {
  const { diaryId, plantId, date } = useParams<{
    diaryId: string;
    plantId: string;
    date: string;
  }>();
  const { plant } = usePlant();
  const { goToPlantPage, goToPlantDay } = useAppRouter();

  const { data: report, isLoading } = useReadPlantEventsByDayQuery(
    { plantId: plantId ?? "", date: date ?? "" },
    { skip: !plantId || !date }
  );

  const dayOrder = useMemo(
    () => (date && plant?.startedAt ? getDayOrder(date, plant.startedAt) : null),
    [date, plant?.startedAt]
  );

  const displayDate = useMemo(
    () => (date ? dayjs(date).format("D MMMM YYYY") : ""),
    [date]
  );

  const avgPh = useMemo(() => {
    if (!report?.wateringEvents?.length) return null;
    let sum = 0;
    let count = 0;
    for (const ev of report.wateringEvents) {
      const p = ev.payload as IWateringComponent;
      const v = p.solution?.ph?.value;
      if (v != null && !Number.isNaN(Number(v))) {
        sum += Number(v);
        count++;
      }
    }
    return count ? (sum / count).toFixed(1) : null;
  }, [report?.wateringEvents]);

  const prevDay = useMemo(() => {
    if (!date) return null;
    return dayjs(date).subtract(1, "day").format("YYYY-MM-DD");
  }, [date]);
  const nextDay = useMemo(() => {
    if (!date) return null;
    return dayjs(date).add(1, "day").format("YYYY-MM-DD");
  }, [date]);

  if (!plantId || !diaryId) {
    return null;
  }

  if (isLoading || !report) {
    return (
      <div style={{ padding: 24, textAlign: "center" }}>
        <Spin tip="Загрузка дня..." />
      </div>
    );
  }

  return (
    <div style={{ padding: "0 0 24px" }}>
      <Row gutter={[16, 16]} align="middle">
        <Col flex="auto">
          <Typography.Title level={3} style={{ margin: 0 }}>
            {displayDate}
          </Typography.Title>
          {dayOrder != null && (
            <Typography.Text type="secondary">
              День {dayOrder}
              {plant?.period && ` · ${PERIOD_LABELS[plant.period] ?? plant.period}`}
            </Typography.Text>
          )}
          {(plant?.location || plant?.light_cycle != null) && (
            <div style={{ marginTop: 4 }}>
              {plant?.location && (
                <Typography.Text type="secondary">
                  Место: {plant.location.name}
                </Typography.Text>
              )}
              {plant?.light_cycle != null && (
                <Typography.Text type="secondary">
                  {plant?.location ? " · " : ""}
                  Световой день: {plant.light_cycle}ч
                </Typography.Text>
              )}
            </div>
          )}
        </Col>
        <Col>
          {plant?.period && (
            <Tag color="blue">{PERIOD_LABELS[plant.period] ?? plant.period}</Tag>
          )}
        </Col>
        <Col>
          <Button type="link" onClick={() => goToPlantPage(diaryId, plantId)}>
            ← К растению
          </Button>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={24}>
          {prevDay && (
            <Button
              style={{ marginRight: 8 }}
              onClick={() => goToPlantDay(diaryId, plantId, prevDay)}
            >
              ← Предыдущий день
            </Button>
          )}
          {nextDay && (
            <Button
              onClick={() => goToPlantDay(diaryId, plantId, nextDay)}
            >
              Следующий день →
            </Button>
          )}
        </Col>
      </Row>

      {report.healthEvents.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <DayHealthAlert healthEvents={report.healthEvents} plantId={plantId} />
        </div>
      )}

      {report.wateringEvents.length > 0 && (
        <Card size="small" title="Удобрения за день" style={{ marginTop: 16 }}>
          <DailyNutrientsTable wateringEvents={report.wateringEvents} />
        </Card>
      )}

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Typography.Text type="secondary">Всего полито (л)</Typography.Text>
            <div>
              <ThunderboltOutlined />{" "}
              {(report.totalVolumeIn + report.totalVolumeOut).toFixed(1)}
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Typography.Text type="secondary">Средний pH</Typography.Text>
            <div>
              <ExperimentOutlined /> {avgPh ?? "—"}
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Typography.Text type="secondary">Рост (см)</Typography.Text>
            <div>
              <RiseOutlined /> {report.lastMeasurementHeight ?? "—"}
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Typography.Text type="secondary">Статус здоровья</Typography.Text>
            <div>
              <HeartOutlined /> {report.dayStatus === "Warning" ? "Внимание" : "Ок"}
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={14}>
          <Card size="small" title="Действия за день">
            <Timeline
              items={report.events.map(ev => ({
                key: ev.documentId,
                dot: EVENT_TYPE_ICONS[ev.type] ?? "•",
                children: (
                  <>
                    <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                      {dayjs(ev.eventDate).format("HH:mm")}
                    </Typography.Text>
                    <br />
                    <EventTimelineContent event={ev} />
                  </>
                ),
              }))}
            />
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card size="small" title="Итоги и Заметки">
            {report.notes.length === 0 ? (
              <Typography.Text type="secondary">Нет заметок за день</Typography.Text>
            ) : (
              <ul style={{ paddingLeft: 20, margin: 0 }}>
                {report.notes.map((n, i) => (
                  <li key={i}>
                    <Typography.Text type="secondary">{n.text}</Typography.Text>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </Col>
      </Row>

      {report.dayPhotos.length > 0 && (
        <Card size="small" title="Фото дня" style={{ marginTop: 24 }}>
          <Image.PreviewGroup>
            <Row gutter={[8, 8]}>
              {report.dayPhotos.map((p, i) => (
                <Col key={p.uid ?? i} xs={12} sm={8} md={6}>
                  <Image
                    src={p.url}
                    alt={p.name}
                    width="100%"
                    style={{ objectFit: "cover", aspectRatio: "1" }}
                  />
                </Col>
              ))}
            </Row>
          </Image.PreviewGroup>
        </Card>
      )}
    </div>
  );
};
