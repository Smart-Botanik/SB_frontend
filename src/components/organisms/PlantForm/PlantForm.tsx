import { Modal } from "antd";
import { useLocation } from "react-router-dom";

import { useAppRouter } from "@/hooks";
import { matchEditPlantPage, matchViewPlantPage } from "@/utils";

import { PlantCommonInfo } from "../PlantCommonInfo";
import { CreatePlantForm } from "../CreatePlantForm";

import { useDeletingPlant, usePlant } from "@/hooks";

export const PlantForm: React.FC = () => {
  const location = useLocation();
  const isEditMode = matchEditPlantPage(location.pathname);
  const isViewMode = matchViewPlantPage(location.pathname);
  const { deletePlant, deletingPlantId, resetDeletingPlantId } =
    useDeletingPlant();
  const { plant, plantId } = usePlant();
  const { goToViewPlantPage } = useAppRouter();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          width: "100%",
        }}
      >
        {isViewMode && <PlantCommonInfo />}
        {isEditMode && (
          <CreatePlantForm
            // isLoading={isUpdating}
            plant={plant}
            // editMode
            // onSubmit={(plant) => updatePlant(plant as IPlant)}
            // onClose={goToViewPlantPage}
          />
        )}
      </div>
      <div>
        <Modal
          okText="Ок"
          cancelText="Закрыть"
          open={!!deletingPlantId}
          onCancel={resetDeletingPlantId}
          // onOk={() => deletePlant(plantId || "")}
        >
          <p>Удалить растение?</p>
        </Modal>
      </div>
    </div>
  );
};
