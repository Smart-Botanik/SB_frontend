import { useCallback, useMemo } from "react";

import { useNavigate, useParams } from "react-router-dom";

import type { EAuthForm } from "@/core/enums";

import {
  ACCOUNT_URL,
  AUTHRORIZATION_URL,
  AUTH_PAGE,
  CREATE_DIARY_URL,
  DIARIES_URL,
  INDEX_PAGE,
  SEARCH_PAGE_URL,
  SIGN_UP_PAGE_FULL_URL,
} from "@/core/urls";
import {
  buildUpCreateNotePage,
  buildUpCreatePlantPage,
  buildUpDiaryPageUrl,
  buildUpEditDiaryPage,
  buildUpEditNote,
  buildUpEditPlantPage,
  buildUpNoteUrl,
  buildUpPlantPageUrl,
  buildUpReportPageUrl,
} from "@/core/utils";

export const useAppRouter = () => {
  const navigate = useNavigate();
  const goToIndexPage = useCallback(() => {
    navigate(INDEX_PAGE);
  }, [navigate]);
  const goToAuthorizationPage = useCallback(() => {
    navigate(AUTHRORIZATION_URL);
  }, [navigate]);
  const { diaryId, plantId } = useParams();

  const goToEditNotePage = useCallback(
    (diaryId = "", plantId = "", noteId = "") => {
      navigate(buildUpEditNote(diaryId, plantId, noteId));
    },
    [navigate]
  );

  const goToViewNotePage = useCallback(
    (diaryId = "", plantId = "", noteId = "") => {
      navigate(buildUpNoteUrl(diaryId, plantId, noteId));
    },
    [navigate]
  );

  const goToDiaryPage = useCallback(
    (diaryId = "") => {
      navigate(buildUpDiaryPageUrl(diaryId));
    },
    [navigate]
  );

  const goToNotePage = useCallback(
    (diaryId: string, plantId: string, noteId: string) => {
      navigate(buildUpNoteUrl(diaryId, plantId, noteId));
    },
    [navigate]
  );

  const goToCreateNotePage = useCallback(
    (diaryId = "", plantId = "") => {
      navigate(buildUpCreateNotePage(diaryId, plantId));
    },
    [navigate]
  );

  const goToEditDiaryPage = useCallback(
    (diaryId: string) => {
      navigate(buildUpEditDiaryPage(diaryId));
    },
    [navigate]
  );

  const goToReportPage = useCallback(
    (diaryId: string) => {
      navigate(buildUpReportPageUrl(diaryId));
    },
    [navigate]
  );

  const goToDiariesPage = useCallback(() => {
    navigate(DIARIES_URL);
  }, [navigate]);

  const goToCreateDiaryPage = useCallback(() => {
    navigate(CREATE_DIARY_URL);
  }, [navigate]);

  const goToPlantPage = useCallback(
    (diaryId: string, plantId: string) => {
      navigate(buildUpPlantPageUrl(diaryId, plantId));
    },
    [navigate]
  );

  const goToPlantPageViaParams = useCallback(() => {
    navigate(buildUpPlantPageUrl(diaryId || "", plantId || ""));
  }, [navigate, diaryId, plantId]);

  const goToEditPlantPage = useCallback(
    (diaryId: string, plantId: string) => {
      navigate(buildUpEditPlantPage(diaryId, plantId));
    },
    [navigate]
  );
  const goToEditPlantPageViaParams = useCallback(() => {
    navigate(buildUpEditPlantPage(diaryId || "", plantId || ""));
  }, [navigate, diaryId, plantId]);

  const goToCreatePlantPage = useCallback(
    (diaryId: string) => {
      navigate(buildUpCreatePlantPage(diaryId));
    },
    [navigate]
  );

  const isEditReportDiaryPage = location.pathname.endsWith("/report/edit");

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
  const goToProfile = useCallback(() => {
    navigate(ACCOUNT_URL);
  }, [navigate]);
  const goToSearchPage = useCallback(() => {
    navigate(SEARCH_PAGE_URL);
  }, [navigate]);

  return useMemo(() => {
    return {
      isEditReportDiaryPage,

      goToEditPlantPageViaParams,
      goToPlantPageViaParams,
      goToAuth,
      goToAuthorizationPage,
      goToCreateDiaryPage,
      goToCreateNotePage,
      goToCreatePlantPage,
      goToDiariesPage,
      goToEditDiaryPage,
      goToEditNotePage,
      goToEditPlantPage,
      goToIndexPage,
      goToNotePage,
      goToPlantPage,
      goToProfile,
      goToRegistration,
      goToReportPage,
      goToSearchPage,
      goToDiaryPage,
      goToViewNotePage,
      setAuthPage,
    };
  }, [
    isEditReportDiaryPage,
    goToEditPlantPageViaParams,
    goToAuth,
    goToAuthorizationPage,
    goToCreateDiaryPage,
    goToCreateNotePage,
    goToCreatePlantPage,
    goToDiariesPage,
    goToEditDiaryPage,
    goToEditNotePage,
    goToEditPlantPage,
    goToIndexPage,
    goToNotePage,
    goToPlantPage,
    goToProfile,
    goToRegistration,
    goToReportPage,
    goToSearchPage,
    goToDiaryPage,
    goToViewNotePage,
    setAuthPage,

    goToPlantPageViaParams,
  ]);
};
