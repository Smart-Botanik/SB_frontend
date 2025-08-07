import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import { CREATE_PLANT_URL, PLANTS_URL } from "../urls";
import {
  buildUpCreateNotePage,
  buildUpEditNote,
  buildUpEditPlantPage,
  buildUpNoteUrl,
  buildUpPlantPageUrl,
  buildUpReportPageUrl,
} from "@/utils";

export const useAppRouter = () => {
  const navigate = useNavigate();
  const goToEditNotePage = useCallback(
    (plantId = "", noteId = "") => {
      navigate(buildUpEditNote(plantId, noteId));
    },
    [navigate]
  );

  const goToViewNotePage = useCallback(
    (plantId = "", noteId = "") => {
      navigate(buildUpNoteUrl(plantId, noteId));
    },
    [navigate]
  );

  const goToViewPlantPage = useCallback(
    (plantId = "") => {
      navigate(buildUpPlantPageUrl(plantId));
    },
    [navigate]
  );

  const goToNotePage = useCallback(
    (plantId: string, noteId: string) => {
      navigate(buildUpNoteUrl(plantId, noteId));
    },
    [navigate]
  );

  const goToCreateNotePage = useCallback(
    (plantId = "") => {
      navigate(buildUpCreateNotePage(plantId));
    },
    [navigate]
  );

  const goToEditPlantPage = useCallback(
    (plantId: string) => {
      navigate(buildUpEditPlantPage(plantId));
    },
    [navigate]
  );

  const goToReportPage = useCallback(
    (plantId: string) => {
      navigate(buildUpReportPageUrl(plantId));
    },
    [navigate]
  );

  const goToPlantsPage = useCallback(() => {
    navigate(PLANTS_URL);
  }, [navigate]);

  const goToCreatePlantPage = useCallback(() => {
    navigate(CREATE_PLANT_URL);
  }, [navigate]);

  const isEditReportPlantPage = location.pathname.endsWith("/report/edit");

  return useMemo(() => {
    return {
      isEditReportPlantPage,

      goToReportPage,
      goToCreateNotePage,
      goToViewPlantPage,
      goToPlantsPage,
      goToNotePage,
      goToEditNotePage,
      goToViewNotePage,
      goToCreatePlantPage,
      goToEditPlantPage,
    };
  }, [
    isEditReportPlantPage,
    goToReportPage,
    goToCreatePlantPage,
    goToCreateNotePage,
    goToViewPlantPage,
    goToPlantsPage,
    goToNotePage,
    goToEditNotePage,
    goToViewNotePage,
    goToEditPlantPage,
  ]);
};
