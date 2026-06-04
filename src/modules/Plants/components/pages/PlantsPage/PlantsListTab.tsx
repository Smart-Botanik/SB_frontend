import { observer } from "mobx-react-lite";

import React from "react";



import { useNavigate } from "react-router-dom";



import { PlusOutlined } from "@ant-design/icons";

import { Button, Flex, Typography } from "antd";



import { usePlants } from "@/core/hooks";

import { routes } from "@/core/routing/routes";

import { CreateSinglePlantModal } from "@/modules/Plants/components/CreateSinglePlantModal";

import { PlantReadCard, type PlantReadCardPlant } from "@/modules/Plants/components/PlantReadCard";



export type TPlantListItem = PlantReadCardPlant;



type PlantsListTabProps = {

  onCreatePlant?: () => void;

};



export const PlantsListTab: React.FC<PlantsListTabProps> = observer(({ onCreatePlant }) => {

  const navigate = useNavigate();

  const { plants, isLoading } = usePlants();

  const [isCreateOpen, setIsCreateOpen] = React.useState(false);



  const openCreate = () => {

    if (onCreatePlant) {

      onCreatePlant();

      return;

    }

    setIsCreateOpen(true);

  };



  return (

    <>

      <Flex vertical gap={16}>

        <Flex justify="end">

          <Button
            type="primary"
            icon={<PlusOutlined />}
            data-testid="plants-create-open-btn"
            onClick={openCreate}
          >
            Новое растение
          </Button>

        </Flex>



        {isLoading ? (

          <Typography.Text>Загрузка...</Typography.Text>

        ) : plants.length === 0 ? (

          <Typography.Text type="secondary">Растения не найдены</Typography.Text>

        ) : (

          <Flex vertical gap={18}>

            {(plants as TPlantListItem[]).map(plant => (

              <PlantReadCard

                key={plant.id}

                plant={plant}

                onOpenPage={id => navigate(routes.plantPublic(id))}

              />

            ))}

          </Flex>

        )}



        {!onCreatePlant ? (

          <CreateSinglePlantModal open={isCreateOpen} onClose={() => setIsCreateOpen(false)} />

        ) : null}

      </Flex>

    </>

  );

});

