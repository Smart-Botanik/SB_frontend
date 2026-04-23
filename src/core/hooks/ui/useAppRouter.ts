import { useCallback, useMemo } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { EAuthForm } from "@/core/enums";
import { routes } from "@/core/routing/routes";

export const useAppRouter = () => {
  const navigate = useNavigate();
  const goToIndexPage = useCallback(() => {
    navigate(routes.index());
  }, [navigate]);
  const goToAuthorizationPage = useCallback(() => {
    navigate(routes.auth(EAuthForm.AUTHORIZATION));
  }, [navigate]);
  const { diaryId, plantId } = useParams();

  const goToEditNotePage = useCallback(
    (diaryId = "", plantId = "", noteId = "") => {
      navigate(routes.noteEdit(diaryId, plantId, noteId));
    },
    [navigate]
  );

  const goToViewNotePage = useCallback(
    (diaryId = "", plantId = "", noteId = "") => {
      navigate(routes.note(diaryId, plantId, noteId));
    },
    [navigate]
  );

  const goToDiaryPage = useCallback(
    (diaryId = "") => {
      navigate(routes.diary(diaryId));
    },
    [navigate]
  );

  const goToNotePage = useCallback(
    (diaryId: string, plantId: string, noteId: string) => {
      navigate(routes.note(diaryId, plantId, noteId));
    },
    [navigate]
  );

  const goToCreateNotePage = useCallback(
    (diaryId = "", plantId = "") => {
      navigate(routes.noteCreate(diaryId, plantId));
    },
    [navigate]
  );

  const goToEditDiaryPage = useCallback(
    (diaryId: string) => {
      navigate(routes.diaryEdit(diaryId));
    },
    [navigate]
  );

  const goToDiariesPage = useCallback(() => {
    navigate(routes.diaries());
  }, [navigate]);

  const goToCreateDiaryPage = useCallback(() => {
    navigate(routes.diaryCreate());
  }, [navigate]);

  const goToPlantPage = useCallback(
    (diaryId: string, plantId: string) => {
      navigate(routes.plant(diaryId, plantId));
    },
    [navigate]
  );

  const goToPlantDay = useCallback(
    (diaryId: string, plantId: string, date: string) => {
      navigate(routes.plantDay(diaryId, plantId, date));
    },
    [navigate]
  );

  const goToEditPlantPage = useCallback(
    (diaryId: string, plantId: string) => {
      navigate(routes.plantEdit(diaryId, plantId));
    },
    [navigate]
  );

  const goToCreatePlantPage = useCallback(
    (diaryId: string) => {
      navigate(routes.plantCreate(diaryId));
    },
    [navigate]
  );

  const goToEditPlantPageViaParams = useCallback(() => {
    navigate(routes.plantEdit(diaryId || "", plantId || ""));
  }, [navigate, diaryId, plantId]);

  const goToPlantPageViaParams = useCallback(() => {
    navigate(routes.plant(diaryId || "", plantId || ""));
  }, [navigate, diaryId, plantId]);

  // user
  const goToAuth = useCallback(() => {
    navigate(routes.authRoot());
  }, [navigate]);
  const goToRegistration = useCallback(() => {
    navigate(routes.auth(EAuthForm.REGISTRATION));
  }, [navigate]);
  const setAuthPage = useCallback(
    (authForm: EAuthForm | string) => {
      navigate(routes.auth(authForm));
    },
    [navigate]
  );
  const goToProfile = useCallback(() => {
    navigate(routes.account());
  }, [navigate]);
  const goToSearchPage = useCallback(() => {
    navigate(routes.search());
  }, [navigate]);

  const goToLocationsPage = useCallback(() => {
    navigate(routes.locations());
  }, [navigate]);

  const goToLocationPage = useCallback(
    (locationId: string) => {
      navigate(routes.location(locationId));
    },
    [navigate]
  );

  const goToCreateLocationPage = useCallback(() => {
    navigate(routes.locationCreate());
  }, [navigate]);

  const goToEditLocationPage = useCallback(
    (locationId: string) => {
      navigate(routes.locationEdit(locationId));
    },
    [navigate]
  );

  const goToPlantsPage = useCallback(() => {
    navigate(routes.plants());
  }, [navigate]);

  const goToPlantBatchesPage = useCallback(() => {
    navigate(routes.plantBatches());
  }, [navigate]);

  return useMemo(() => {
    return {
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
      goToPlantDay,
      goToProfile,
      goToRegistration,
      goToSearchPage,
      goToLocationsPage,
      goToLocationPage,
      goToCreateLocationPage,
      goToEditLocationPage,
      goToPlantsPage,
      goToPlantBatchesPage,
      goToDiaryPage,
      goToViewNotePage,
      setAuthPage,
    };
  }, [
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
    goToPlantDay,
    goToProfile,
    goToRegistration,
    goToSearchPage,
    goToLocationsPage,
    goToLocationPage,
    goToCreateLocationPage,
    goToEditLocationPage,
    goToPlantsPage,
    goToPlantBatchesPage,
    goToDiaryPage,
    goToViewNotePage,
    setAuthPage,

    goToPlantPageViaParams,
  ]);
};
