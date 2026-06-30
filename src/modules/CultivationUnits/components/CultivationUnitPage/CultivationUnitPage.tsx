import { observer } from "mobx-react-lite";

import React from "react";



import { Link, useNavigate, useParams } from "react-router-dom";



import { EditOutlined, LeftOutlined } from "@ant-design/icons";

import { Button, Card, Col, Flex, Row, Typography } from "antd";



import { useCultivationUnit } from "@/core/hooks";

import { routes } from "@/core/routing/routes";

import { LOCATIONS_AREA_TABS } from "@/core/routing/locationsAreaTabs";

import { LocationSpecsLightingCard } from "@/modules/Locations/components/LocationSpecsLightingCard";



import { CultivationUnitEventsSection } from "./CultivationUnitEventsSection";

import { CultivationUnitHero } from "./CultivationUnitHero";

import { CultivationUnitPageSkeleton } from "./CultivationUnitPageSkeleton";

import { CultivationUnitProductCard } from "./CultivationUnitProductCard";

import { CultivationUnitSpecsSummary } from "./CultivationUnitSpecsSummary";



export const CultivationUnitPage = observer(() => {

  const { cultivationUnitId } = useParams();

  const navigate = useNavigate();

  const { data: unit, isLoading, isLoaded, error } = useCultivationUnit(cultivationUnitId);



  if (isLoading && !unit) {

    return (

      <div style={{ padding: 24 }}>

        <CultivationUnitPageSkeleton />

      </div>

    );

  }



  if (!cultivationUnitId || (isLoaded && !unit)) {

    return (

      <div style={{ padding: 24 }}>

        <Flex vertical gap={12}>

          <Typography.Title level={4} style={{ margin: 0 }}>

            Окружение не найдено

          </Typography.Title>

          {error ? (

            <Typography.Text type="danger">{error}</Typography.Text>

          ) : (

            <Typography.Text type="secondary">

              Проверьте ссылку или вернитесь к списку окружений.

            </Typography.Text>

          )}

          <Button icon={<LeftOutlined />} onClick={() => navigate(routes.locations("placement"))}>

            К списку

          </Button>

        </Flex>

      </div>

    );

  }



  if (!unit) {

    return (

      <div style={{ padding: 24 }}>

        <CultivationUnitPageSkeleton />

      </div>

    );

  }



  const backRoute =

    unit.type === "indoor"

      ? routes.locations(LOCATIONS_AREA_TABS.equipment)

      : unit.environment === "outdoor_bed"

        ? routes.locations(LOCATIONS_AREA_TABS.beds)

        : routes.locations(LOCATIONS_AREA_TABS.placement);



  return (

    <div style={{ padding: 24 }}>

      <Flex vertical gap={16} style={{ maxWidth: 960, margin: "0 auto" }}>

        <Flex justify="space-between" wrap gap={12}>

          <Button icon={<LeftOutlined />} onClick={() => navigate(backRoute)}>

            Назад

          </Button>

          <Button

            type="primary"

            icon={<EditOutlined />}

            onClick={() => navigate(routes.cultivationUnitEdit(unit.id))}

          >

            Редактировать

          </Button>

        </Flex>



        <CultivationUnitHero unit={unit} />



        <Row gutter={[16, 16]}>

          <Col xs={24} md={12}>

            <Flex vertical gap={16}>

              <CultivationUnitSpecsSummary unit={unit} />

              <CultivationUnitProductCard product={unit.enclosureProduct} />

            </Flex>

          </Col>



          <Col xs={24} md={12}>

            <Flex vertical gap={16}>

              {unit.primaryLocationId && unit.primaryLocationName ? (

                <Card title="Локация" size="small">

                  <Link to={routes.location(unit.primaryLocationId)}>{unit.primaryLocationName}</Link>

                </Card>

              ) : null}



              {unit.placementLocations?.length ? (

                <Card title="Размещения" size="small">

                  <Flex vertical gap={4}>

                    {unit.placementLocations.map(p => (

                      <Typography.Text key={p.id}>

                        <Link to={routes.location(p.id)}>{p.name}</Link>

                        {p.role !== "primary" ? ` (${p.role})` : ""}

                      </Typography.Text>

                    ))}

                  </Flex>

                </Card>

              ) : null}



              {unit.plantsInUnit?.length ? (

                <Card title="Растения" size="small">

                  {unit.plantsInUnit.map(p => (

                    <Typography.Text key={p.id} style={{ display: "block" }}>

                      {p.name}

                    </Typography.Text>

                  ))}

                </Card>

              ) : null}



              {unit.diariesInUnit?.length ? (

                <Card title="Дневники" size="small">

                  <Flex vertical gap={4}>

                    {unit.diariesInUnit.map(d => (

                      <Typography.Text key={d.id}>

                        <Link to={routes.diary(d.id)}>{d.title?.trim() || "Без названия"}</Link>

                      </Typography.Text>

                    ))}

                  </Flex>

                </Card>

              ) : null}

            </Flex>

          </Col>

        </Row>



        <LocationSpecsLightingCard specs={unit.specs} />



        <CultivationUnitEventsSection cultivationUnitId={unit.id} />

      </Flex>

    </div>

  );

});


