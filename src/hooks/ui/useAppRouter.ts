import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import {
  AUTHRORIZATION_URL,
  AUTH_PAGE,
  CREATE_DIARY_URL,
  DIARIES_URL,
  INDEX_PAGE,
  SIGN_UP_PAGE_FULL_URL,
} from "@/urls";
import {
  buildUpCreateNotePage,
  buildUpDiaryPageUrl,
  buildUpEditDiaryPage,
  buildUpEditNote,
  buildUpNoteUrl,
  buildUpReportPageUrl,
  buildUpUserAccountUrl,
} from "@/utils";
import type { EAuthForm } from "@/enums";

export const useAppRouter = () => {
  const navigate = useNavigate();
  const goToIndexPage = useCallback(() => {
    navigate(INDEX_PAGE);
  }, [navigate]);
  const goToAuthorizationPage = useCallback(() => {
    navigate(AUTHRORIZATION_URL);
  }, [navigate]);

  const goToEditNotePage = useCallback(
    (diaryId = "", noteId = "") => {
      navigate(buildUpEditNote(diaryId, noteId));
    },
    [navigate]
  );

  const goToViewNotePage = useCallback(
    (diaryId = "", noteId = "") => {
      navigate(buildUpNoteUrl(diaryId, noteId));
    },
    [navigate]
  );

  const goToViewDiaryPage = useCallback(
    (diaryId = "") => {
      navigate(buildUpDiaryPageUrl(diaryId));
    },
    [navigate]
  );

  const goToNotePage = useCallback(
    (diaryId: string, noteId: string) => {
      navigate(buildUpNoteUrl(diaryId, noteId));
    },
    [navigate]
  );

  const goToCreateNotePage = useCallback(
    (diaryId = "") => {
      navigate(buildUpCreateNotePage(diaryId));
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
      isEditReportDiaryPage,

      goToAuth,
      goToRegistration,
      setAuthPage,
      goToUserSettings,
      goToAuthorizationPage,
      goToIndexPage,
      goToReportPage,
      goToCreateNotePage,
      goToViewDiaryPage,
      goToDiariesPage,
      goToNotePage,
      goToEditNotePage,
      goToViewNotePage,
      goToCreateDiaryPage,
      goToEditDiaryPage,
    };
  }, [
    isEditReportDiaryPage,
    goToAuth,
    goToRegistration,
    setAuthPage,
    goToUserSettings,
    goToAuthorizationPage,
    goToIndexPage,
    goToReportPage,
    goToCreateNotePage,
    goToViewDiaryPage,
    goToDiariesPage,
    goToNotePage,
    goToEditNotePage,
    goToViewNotePage,
    goToCreateDiaryPage,
    goToEditDiaryPage,
  ]);
};
