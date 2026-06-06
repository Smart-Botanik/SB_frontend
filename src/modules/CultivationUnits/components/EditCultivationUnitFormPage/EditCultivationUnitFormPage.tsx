import React from "react";

import { observer } from "mobx-react-lite";
import { useParams } from "react-router-dom";

import { CultivationUnitForm } from "../CultivationUnitForm";

import { useEditCultivationUnit } from "@/core/hooks";

export const EditCultivationUnitFormPage = observer(() => {
  const { cultivationUnitId } = useParams();
  const { data: unit, editCultivationUnit, isLoading, isSaving } = useEditCultivationUnit(
    cultivationUnitId,
  );

  if (!cultivationUnitId) return <div style={{ padding: 24 }}>Некорректный адрес</div>;
  if (isLoading || !unit) {
    return <div style={{ padding: 24 }}>{isLoading ? "Загрузка..." : "Окружение не найдено"}</div>;
  }

  return (
    <div style={{ padding: 24 }}>
      <CultivationUnitForm unit={unit} isLoading={isSaving} onSubmit={editCultivationUnit} />
    </div>
  );
});
