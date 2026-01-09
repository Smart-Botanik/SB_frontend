import React, { useMemo } from "react";

import { useLocation, useParams } from "react-router-dom";

import { Breadcrumb, Skeleton } from "antd";

import styles from "./DiaryBreadcrumbs.module.scss";

import { useAppRouter } from "@/core/hooks";
import { matchNoteCreate, matchNoteEdit } from "@/core/utils";
import { useGetDiaryPage, usePlant } from "@/modules/Diary/hooks";
import { useEditNote } from "@/modules/Diary/Note/hooks";

export const DiaryBreadcrumbs: React.FC = () => {
  const { diaryPage, isLoading } = useGetDiaryPage();
  const { diaryId, plantId, noteId } = useParams();
  const location = useLocation();
  const { goToDiaryPage, goToDiariesPage, goToPlantPage, goToViewNotePage } = useAppRouter();
  const { plant, isLoading: isPlantLoading } = usePlant();
  const isCreatingNote = matchNoteCreate(location.pathname);
  const isEditingNote = matchNoteEdit(location.pathname);
  const isCreatingPlant = location.pathname.includes("/plant/create");
  const isEditingPlant =
    plantId && location.pathname.includes("/plant") && location.pathname.includes("/edit");
  const { note, isLoading: isNoteLoading } = useEditNote(
    plantId && !isCreatingNote ? plantId : "",
    noteId && !isCreatingNote ? noteId : ""
  );
  const normalizedDiaryId = diaryPage?.id || diaryId || "";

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

    // Добавляем растение в breadcrumbs, если мы на странице растения или заметки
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
      // Если создаем растение, но plantId еще нет
      items.push({
        title: "Создание растения",
      });
    }

    // Добавляем заметку в breadcrumbs, если мы на странице заметки
    if (noteId || isCreatingNote || isEditingNote) {
      const noteTitle = isCreatingNote
        ? "Создание заметки"
        : isEditingNote
        ? "Редактирование заметки"
        : note?.title || "Заметка";

      items.push({
        title: (
          <div>
            {isNoteLoading && !isCreatingNote ? (
              <Skeleton.Node active style={{ width: 120, height: 18 }} />
            ) : (
              noteTitle
            )}
          </div>
        ),
        onClick: e => {
          e.preventDefault();
          if (normalizedDiaryId && plantId && noteId && !isCreatingNote && !isEditingNote) {
            goToViewNotePage(normalizedDiaryId, plantId, noteId);
          }
        },
        href: "",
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
    noteId,
    note?.title,
    isNoteLoading,
    normalizedDiaryId,
    isCreatingNote,
    isEditingNote,
    isCreatingPlant,
    isEditingPlant,
    goToDiariesPage,
    goToDiaryPage,
    goToPlantPage,
    goToViewNotePage,
  ]);

  return <Breadcrumb className={styles.breadcrumbs} items={breadcrumbItems} />;
};
