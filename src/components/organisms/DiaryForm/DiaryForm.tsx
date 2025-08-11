import { Modal } from "antd";
import { useLocation } from "react-router-dom";

import { matchEditDiaryPage, matchViewDiaryPage } from "@/utils";

import { DiaryCommonInfo } from "../DiaryCommonInfo";
import { CreateDiaryForm } from "../CreateDiaryForm";

import { useDeletingDiary, useDiary } from "@/hooks";

export const DiaryForm: React.FC = () => {
  const location = useLocation();
  const isEditMode = matchEditDiaryPage(location.pathname);
  const isViewMode = matchViewDiaryPage(location.pathname);
  const { deletingDiaryId, resetDeletingDiaryId } = useDeletingDiary();
  const { diary } = useDiary();
  // const { goToViewDiaryPage } = useAppRouter();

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
        {isViewMode && <DiaryCommonInfo />}
        {isEditMode && (
          <CreateDiaryForm
            // isLoading={isUpdating}
            diary={diary}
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
          open={!!deletingDiaryId}
          onCancel={resetDeletingDiaryId}
          // onOk={() => deletePlant(plantId || "")}
        >
          <p>Удалить растение?</p>
        </Modal>
      </div>
    </div>
  );
};
