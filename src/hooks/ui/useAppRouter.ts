import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import {
  AUTHRORIZATION_URL,
  AUTH_PAGE,
  CREATE_PLANT_URL,
  INDEX_PAGE,
  PLANTS_URL,
  SIGN_UP_PAGE_FULL_URL,
} from "@/urls";
import {
  buildUpCreateNotePage,
  buildUpEditNote,
  buildUpEditPlantPage,
  buildUpNoteUrl,
  buildUpPlantPageUrl,
  buildUpReportPageUrl,
  buildUpUserAccountUrl,
} from "@/utils";
import type { EAuthForm } from "../enums";

export const useAppRouter = () => {
  const navigate = useNavigate();
  const goToIndexPage = useCallback(() => {
    navigate(INDEX_PAGE);
  }, [navigate]);
  const goToAuthorizationPage = useCallback(() => {
    navigate(AUTHRORIZATION_URL);
  }, [navigate]);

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

  // user
  const goToAuth = useCallback(() => {
    navigate(AUTH_PAGE);
  }, [navigate]);
  const goToRegistration = useCallback(() => {
    navigate(SIGN_UP_PAGE_FULL_URL);
  }, [navigate]);
  const setAuthPage = useCallback(
    (authForm: EAuthForm | string) => {
      navigate(AUTH_PAGE + "/" + authForm);
    },
    [navigate]
  );
  const goToUserSettings = useCallback(
    (userId = "") => {
      if (userId) {
        navigate(buildUpUserAccountUrl(userId));
      }
    },
    [navigate]
  );

  return useMemo(() => {
    return {
      isEditReportPlantPage,

      goToAuth,
      goToRegistration,
      setAuthPage,
      goToUserSettings,
      goToAuthorizationPage,
      goToIndexPage,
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
    goToAuth,
    goToRegistration,
    setAuthPage,
    goToUserSettings,
    goToAuthorizationPage,
    goToIndexPage,
    goToReportPage,
    goToCreateNotePage,
    goToViewPlantPage,
    goToPlantsPage,
    goToNotePage,
    goToEditNotePage,
    goToViewNotePage,
    goToCreatePlantPage,
    goToEditPlantPage,
  ]);
};
