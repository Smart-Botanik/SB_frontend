import React from "react";

import { Modal, type ModalProps } from "antd";
import { useParams } from "react-router-dom";

// import { useDiaries } from "@/hooks";
// import { useDelittingPlant } from '../../hooks/useDeletingPlant';

export const DeleteDiaryModalConainer: React.FC<ModalProps> = (props) => {
  const { diaryId } = useParams();
  // const { deletePlant } = useDelittingPlant();

  return (
    <Modal
      {...props}
      title="Подтвердите действие"
      // onOk={() => deletePlant(plantId || '')}
    >
      <p>Удалить дневник?</p>
    </Modal>
  );
};
