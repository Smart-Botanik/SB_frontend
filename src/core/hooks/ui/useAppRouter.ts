import { useCallback, useMemo } from "react";



import { useNavigate, useParams } from "react-router-dom";



import { EAuthForm } from "@/core/enums";

import { routes } from "@/core/routing/routes";

import type { LocationsAreaTab } from "@/core/routing/locationsAreaTabs";



export const useAppRouter = () => {

  const navigate = useNavigate();

  const goToIndexPage = useCallback(() => {

    navigate(routes.index());

  }, [navigate]);

  const goToAuthorizationPage = useCallback(() => {

    navigate(routes.auth(EAuthForm.AUTHORIZATION));

  }, [navigate]);

  const { diaryId, plantId } = useParams();



  const goToDiaryPage = useCallback(

    (diaryId = "") => {

      navigate(routes.diary(diaryId));

    },

    [navigate],

  );



  const goToEditDiaryPage = useCallback(

    (diaryId: string) => {

      navigate(routes.diaryEdit(diaryId));

    },

    [navigate],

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

    [navigate],

  );



  const goToPlantDay = useCallback(

    (diaryId: string, plantId: string, date: string) => {

      navigate(routes.plantDay(diaryId, plantId, date));

    },

    [navigate],

  );



  const goToEditPlantPage = useCallback(

    (diaryId: string, plantId: string) => {

      navigate(routes.plantEdit(diaryId, plantId));

    },

    [navigate],

  );



  const goToCreatePlantPage = useCallback(

    (diaryId: string) => {

      navigate(routes.plantCreate(diaryId));

    },

    [navigate],

  );



  const goToEditPlantPageViaParams = useCallback(() => {

    navigate(routes.plantEdit(diaryId || "", plantId || ""));

  }, [navigate, diaryId, plantId]);



  const goToPlantPageViaParams = useCallback(() => {

    navigate(routes.plant(diaryId || "", plantId || ""));

  }, [navigate, diaryId, plantId]);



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

    [navigate],

  );

  const goToProfile = useCallback(() => {

    navigate(routes.account());

  }, [navigate]);

  const goToSearchPage = useCallback(() => {

    navigate(routes.search());

  }, [navigate]);



  const goToLocationsPage = useCallback(
    (tab?: LocationsAreaTab) => {
      navigate(routes.locations(tab));
    },
    [navigate],
  );



  const goToLocationPage = useCallback(

    (locationId: string) => {

      navigate(routes.location(locationId));

    },

    [navigate],

  );



  const goToCreateLocationPage = useCallback(() => {

    navigate(routes.locationCreate());

  }, [navigate]);



  const goToEditLocationPage = useCallback(

    (locationId: string) => {

      navigate(routes.locationEdit(locationId));

    },

    [navigate],

  );



  const goToCultivationUnitsPage = useCallback(() => {

    navigate(routes.locations("placement"));

  }, [navigate]);



  const goToCultivationUnitPage = useCallback(

    (cultivationUnitId: string) => {

      navigate(routes.cultivationUnit(cultivationUnitId));

    },

    [navigate],

  );



  const goToCreateCultivationUnitPage = useCallback(

    (primaryLocationId?: string) => {

      navigate(
        routes.cultivationUnitCreate(
          primaryLocationId ? { primaryLocationId } : undefined,
        ),
      );

    },

    [navigate],

  );



  const goToEditCultivationUnitPage = useCallback(

    (cultivationUnitId: string) => {

      navigate(routes.cultivationUnitEdit(cultivationUnitId));

    },

    [navigate],

  );



  const goToPlantsPage = useCallback(() => {

    navigate(routes.plants());

  }, [navigate]);



  const goToMetricsHub = useCallback(() => {

    navigate(routes.metrics());

  }, [navigate]);



  const goToMetricPage = useCallback(

    (metricId: string) => {

      navigate(routes.metric(metricId));

    },

    [navigate],

  );



  const goToGrowLocationPage = useCallback(

    (locationId: string) => {

      navigate(routes.growLocation(locationId));

    },

    [navigate],

  );



  const goToGrowPlantPage = useCallback(

    (plantId: string) => {

      navigate(routes.growPlant(plantId));

    },

    [navigate],

  );



  const goToPlantBatchesPage = useCallback(() => {

    navigate(routes.plants("groups"));

  }, [navigate]);



  return useMemo(() => {

    return {

      goToEditPlantPageViaParams,

      goToPlantPageViaParams,

      goToAuth,

      goToAuthorizationPage,

      goToCreateDiaryPage,

      goToCreatePlantPage,

      goToDiariesPage,

      goToEditDiaryPage,

      goToEditPlantPage,

      goToIndexPage,

      goToPlantPage,

      goToPlantDay,

      goToProfile,

      goToRegistration,

      goToSearchPage,

      goToLocationsPage,

      goToLocationPage,

      goToCreateLocationPage,

      goToEditLocationPage,

      goToCultivationUnitsPage,

      goToCultivationUnitPage,

      goToCreateCultivationUnitPage,

      goToEditCultivationUnitPage,

      goToPlantsPage,

      goToMetricsHub,

      goToMetricPage,

      goToGrowLocationPage,

      goToGrowPlantPage,

      goToPlantBatchesPage,

      goToDiaryPage,

      setAuthPage,

    };

  }, [

    goToEditPlantPageViaParams,

    goToPlantPageViaParams,

    goToAuth,

    goToAuthorizationPage,

    goToCreateDiaryPage,

    goToCreatePlantPage,

    goToDiariesPage,

    goToEditDiaryPage,

    goToEditPlantPage,

    goToIndexPage,

    goToPlantPage,

    goToPlantDay,

    goToProfile,

    goToRegistration,

    goToSearchPage,

    goToLocationsPage,

    goToLocationPage,

    goToCreateLocationPage,

    goToEditLocationPage,

    goToCultivationUnitsPage,

    goToCultivationUnitPage,

    goToCreateCultivationUnitPage,

    goToEditCultivationUnitPage,

    goToPlantsPage,

    goToMetricsHub,

    goToMetricPage,

    goToGrowLocationPage,

    goToGrowPlantPage,

    goToPlantBatchesPage,

    goToDiaryPage,

    setAuthPage,

  ]);

};

