import React from "react";

import { Modal, type ModalProps } from "antd";
import { useParams } from "react-router-dom";

import { usePlants } from "../../hooks/usePlants";
// import { useDelittingPlant } from '../../hooks/useDeletingPlant';

export const DeletePlantModalConainer: React.FC<ModalProps> = (props) => {
  const { plantId } = useParams();
  // const { deletePlant } = useDelittingPlant();

  return (
    <Modal
      {...props}
      title="Подтвердите действие"
      // onOk={() => deletePlant(plantId || '')}
    >
      <p>Удалить растение?</p>
    </Modal>
  );
};
