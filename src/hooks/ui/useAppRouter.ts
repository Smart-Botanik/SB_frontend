import { useCallback, useMemo } from "react";

import { useNavigate } from "react-router-dom";

import {
  ACCOUNT_URL,
  AUTHRORIZATION_URL,
  AUTH_PAGE,
  CREATE_DIARY_URL,
  DIARIES_URL,
  INDEX_PAGE,
  SEARCH_PAGE_URL,
  SIGN_UP_PAGE_FULL_URL,
} from "@/urls";

import type { EAuthForm } from "@/enums";

import {
  buildUpCreateNotePage,
  buildUpDiaryPageUrl,
  buildUpEditDiaryPage,
  buildUpEditNote,
  buildUpNoteUrl,
  buildUpReportPageUrl,
  buildUpUserAccountUrl,
} from "@/utils";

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
  const goToProfile = useCallback(() => {
    navigate(ACCOUNT_URL);
  }, [navigate]);
  const goToSearchPage = useCallback(() => {
    navigate(SEARCH_PAGE_URL);
  }, [navigate]);

  return useMemo(() => {
    return {
      isEditReportDiaryPage,

      goToAuth,
      goToAuthorizationPage,
      goToCreateDiaryPage,
      goToCreateNotePage,
      goToDiariesPage,
      goToEditDiaryPage,
      goToEditNotePage,
      goToIndexPage,
      goToNotePage,
      goToProfile,
      goToRegistration,
      goToReportPage,
      goToSearchPage,
      goToViewDiaryPage,
      goToViewNotePage,
      setAuthPage,
    };
  }, [
    isEditReportDiaryPage,
    goToAuth,
    goToAuthorizationPage,
    goToCreateDiaryPage,
    goToCreateNotePage,
    goToDiariesPage,
    goToEditDiaryPage,
    goToEditNotePage,
    goToIndexPage,
    goToNotePage,
    goToProfile,
    goToRegistration,
    goToReportPage,
    goToSearchPage,
    goToViewDiaryPage,
    goToViewNotePage,
    setAuthPage,
  ]);
};
