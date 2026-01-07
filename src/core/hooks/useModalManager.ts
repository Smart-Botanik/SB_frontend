import { useState } from "react";

export const useModalManager = () => {
  const [isOpened, setIsOpened] = useState(false);
  const openModal = () => setIsOpened(() => true);
  const closeModal = () => setIsOpened(() => false);

  return {
    isOpened,
    closeModal,
    openModal,
  };
};
