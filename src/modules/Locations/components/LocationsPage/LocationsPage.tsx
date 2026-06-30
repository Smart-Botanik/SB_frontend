import { observer } from "mobx-react-lite";

import React, { useState } from "react";



import { useNavigate, useSearchParams } from "react-router-dom";



import { FileAddFilled, MoreOutlined } from "@ant-design/icons";

import { Button, Card, Dropdown, Flex, Tag, Typography, message } from "antd";



import type { ILocation } from "@/interfaces";

import type { ELocationStatus } from "@/interfaces";



import { LOCATION_STATUS_LABELS } from "@/core/constants/locationDisplayLabels";

import { useLocations } from "@/core/hooks";

import {

  LOCATIONS_AREA_TAB_LABELS,

  LOCATIONS_AREA_TABS,

  parseLocationsAreaTab,

} from "@/core/routing/locationsAreaTabs";

import { routes } from "@/core/routing/routes";

import { useRootMstStore } from "@/core/store-mst/provider";

import { CultivationUnitsList } from "@/modules/CultivationUnits/components/CultivationUnitsList";



const LocationsList: React.FC = observer(() => {

  const navigate = useNavigate();

  const store = useRootMstStore();

  const { locations, isLoading } = useLocations();

  const [isDeleting, setIsDeleting] = useState(false);

  const [deletingId, setDeletingId] = useState<string | null>(null);



  const handleDelete = async (record: ILocation) => {

    try {

      setDeletingId(record.id);

      setIsDeleting(true);

      await store.deleteLocation(record.id);

      void store.fetchLocations();

      message.success("Локация удалена");

    } catch (err: unknown) {

      const msg =

        err && typeof err === "object" && "message" in err

          ? String((err as { message?: string }).message ?? "Ошибка удаления")

          : "Нельзя удалить локацию: к ней привязаны растения";

      message.error(msg);

    } finally {

      setIsDeleting(false);

      setDeletingId(null);

    }

  };



  if (isLoading) {

    return <Typography.Text>Загрузка...</Typography.Text>;

  }



  if (!locations.length) {

    return <Typography.Text type="secondary">Нет локаций</Typography.Text>;

  }



  return (

    <Flex vertical gap={18}>

      {locations.map(loc => (

        <Card

          key={loc.id}

          bodyStyle={{ padding: "8px" }}

          style={{ width: "100%", cursor: "pointer" }}

          onClick={() => navigate(routes.location(loc.id))}

        >

          <Flex align="center" justify="space-between" gap={12} wrap style={{ marginBottom: 8 }}>

            <Flex vertical gap={6} style={{ minWidth: 0, flex: 1 }}>

              <Typography.Text strong ellipsis>

                {loc.name}

              </Typography.Text>

              <Flex gap={8} wrap>

                <Tag color={loc.status === "active" ? "green" : "default"}>

                  {LOCATION_STATUS_LABELS[loc.status as ELocationStatus] ?? loc.status}

                </Tag>

              </Flex>

            </Flex>



            <Dropdown

              trigger={["click"]}

              placement="bottomRight"

              menu={{

                items: [

                  { key: "edit", label: "Редактировать" },

                  {

                    key: "delete",

                    danger: true,

                    disabled: isDeleting && deletingId === loc.id,

                    label: isDeleting && deletingId === loc.id ? "Удаление..." : "Удалить",

                  },

                ],

                onClick: ({ key, domEvent }) => {

                  domEvent.stopPropagation();

                  if (key === "edit") {

                    navigate(routes.locationEdit(loc.id));

                    return;

                  }

                  if (key === "delete") {

                    void handleDelete(loc);

                  }

                },

              }}

            >

              <Button

                type="text"

                aria-label="Действия"

                icon={<MoreOutlined />}

                onClick={e => e.stopPropagation()}

              />

            </Dropdown>

          </Flex>



          {loc.description ? (

            <Typography.Paragraph style={{ marginBottom: 0 }}>{loc.description}</Typography.Paragraph>

          ) : (

            <Typography.Text type="secondary">Без описания</Typography.Text>

          )}

        </Card>

      ))}

    </Flex>

  );

});



const PlacementTabContent: React.FC = () => {

  const navigate = useNavigate();



  return (

    <Flex vertical gap={16}>

      <Flex gap={12} wrap>

        <Button

          color="green"

          variant="solid"

          icon={<FileAddFilled />}

          onClick={() => navigate(routes.cultivationUnitCreate())}

        >

          + Добавить место

        </Button>

        <Button

          onClick={() =>

            navigate(

              routes.cultivationUnitCreate({

                locationType: "greenhouse",

                environment: "greenhouse_classic",

              }),

            )

          }

        >

          Теплица

        </Button>

      </Flex>

      <CultivationUnitsList emptyText="Нет окружений. Создайте место для выращивания." />

    </Flex>

  );

};



const BedsTabContent: React.FC = () => {

  const navigate = useNavigate();



  return (

    <Flex vertical gap={16}>

      <Button

        color="green"

        variant="solid"

        icon={<FileAddFilled />}

        onClick={() =>

          navigate(

            routes.cultivationUnitCreate({

              locationType: "outdoor",

              environment: "outdoor_bed",

            }),

          )

        }

      >

        Добавить грядку

      </Button>

      <CultivationUnitsList

        filter={{ locationType: "outdoor", environment: "outdoor_bed" }}

        emptyText="Нет грядок. Создайте первую грядку."

      />

    </Flex>

  );

};



const EquipmentTabContent: React.FC = () => {

  const navigate = useNavigate();



  return (

    <Flex vertical gap={16}>

      <Button

        color="green"

        variant="solid"

        icon={<FileAddFilled />}

        onClick={() =>

          navigate(

            routes.cultivationUnitCreate({

              locationType: "indoor",

            }),

          )

        }

      >

        Добавить гроубокс

      </Button>

      <CultivationUnitsList

        filter={{ locationType: "indoor" }}

        emptyText="Нет гроубоксов. Добавьте первый гроубокс, шкаф или комнату."

      />

    </Flex>

  );

};



const PAGE_TITLES = {

  [LOCATIONS_AREA_TABS.general]: "Локации",

  [LOCATIONS_AREA_TABS.placement]: LOCATIONS_AREA_TAB_LABELS.placement,

  [LOCATIONS_AREA_TABS.beds]: LOCATIONS_AREA_TAB_LABELS.beds,

  [LOCATIONS_AREA_TABS.equipment]: LOCATIONS_AREA_TAB_LABELS.equipment,

} as const;



export const LocationsPage = observer(() => {

  const [searchParams] = useSearchParams();

  const activeTab = parseLocationsAreaTab(searchParams.get("tab"));



  return (

    <div style={{ padding: 24 }}>

      <Typography.Title level={3} style={{ marginTop: 0, marginBottom: 16 }}>

        {PAGE_TITLES[activeTab]}

      </Typography.Title>



      {activeTab === LOCATIONS_AREA_TABS.general ? <LocationsList /> : null}

      {activeTab === LOCATIONS_AREA_TABS.placement ? <PlacementTabContent /> : null}

      {activeTab === LOCATIONS_AREA_TABS.beds ? <BedsTabContent /> : null}

      {activeTab === LOCATIONS_AREA_TABS.equipment ? <EquipmentTabContent /> : null}

    </div>

  );

});


