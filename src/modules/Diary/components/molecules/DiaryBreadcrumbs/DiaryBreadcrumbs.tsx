import React, { useMemo } from "react";

import { useLocation, useParams } from "react-router-dom";

import { Breadcrumb, Skeleton } from "antd";

import styles from "./DiaryBreadcrumbs.module.scss";

import { useAppRouter, usePlant } from "@/core/hooks";
import { useGetDiaryPage } from "@/modules/Diary/hooks";

export const DiaryBreadcrumbs: React.FC = () => {
  const { diaryPage, isLoading } = useGetDiaryPage();
  const { diaryId, plantId } = useParams();
  const location = useLocation();
  const { goToDiaryPage, goToDiariesPage, goToPlantPage } = useAppRouter();
  const { plant, isLoading: isPlantLoading } = usePlant();
  const normalizedDiaryId = diaryPage?.id || diaryId || "";
  const isCreatingPlant = location.pathname.includes("/plant/create");
  const isEditingPlant =
    plantId && location.pathname.includes("/plant") && location.pathname.includes("/edit");

  const breadcrumbItems = useMemo(() => {
    const items: Array<{
      title: React.ReactNode;
      onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
      href?: string;
    }> = [
      {
        title: "Список дневников",
        onClick: e => {
          e.preventDefault();
          goToDiariesPage();
        },
        href: "",
      },
      {
        title: (
          <div>
            {isLoading ? (
              <Skeleton.Node active style={{ width: 160, height: 18 }} />
            ) : (
              diaryPage?.title
            )}
          </div>
        ),
        onClick: e => {
          e.preventDefault();
          if (diaryPage?.id) {
            goToDiaryPage(diaryPage?.id);
          }
        },
        href: "",
      },
    ];

    if (plantId) {
      const plantTitle = plant?.title || plant?.product?.name || "Растение";
      items.push({
        title: (
          <div>
            {isPlantLoading ? (
              <Skeleton.Node active style={{ width: 120, height: 18 }} />
            ) : isEditingPlant ? (
              "Редактирование растения"
            ) : (
              plantTitle
            )}
          </div>
        ),
        onClick: e => {
          e.preventDefault();
          if (normalizedDiaryId && plantId && !isEditingPlant) {
            goToPlantPage(normalizedDiaryId, plantId);
          }
        },
        href: "",
      });
    } else if (isCreatingPlant) {
      items.push({
        title: "Создание растения",
      });
    }

    return items;
  }, [
    isLoading,
    diaryPage?.title,
    diaryPage?.id,
    plantId,
    plant?.title,
    plant?.product?.name,
    isPlantLoading,
    normalizedDiaryId,
    isCreatingPlant,
    isEditingPlant,
    goToDiariesPage,
    goToDiaryPage,
    goToPlantPage,
  ]);

  return <Breadcrumb className={styles.breadcrumbs} items={breadcrumbItems} />;
};
