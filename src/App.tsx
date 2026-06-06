import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { ConfigProvider, App as AntdApp } from "antd";

import { AppLayout, NavigateToDiariesPage, PrivateRoute, UserProvider } from "@/core/components";
import { routePatterns, routes } from "@/core/routing/routes";
import { RootMstProvider, rootMstStore } from "@/core/store-mst/provider";
import {
  DiaryPage,
  DiaryPageLayout,
  DiariesPage,
  EditDiaryForm,
} from "@/modules/Diary";
import {
  CreateLocationFormPage,
  EditLocationFormPage,
  LocationPage,
  LocationsPage,
} from "@/modules/Locations";
import {
  CreateCultivationUnitFormPage,
  CultivationUnitPage,
  CultivationUnitsPage,
  EditCultivationUnitFormPage,
} from "@/modules/CultivationUnits";
import {
  CreatePlantPage,
  EditPlantPage,
  PlantsPage,
  PlantDayPage,
  PlantPage,
  PlantNestPage,
} from "@/modules/Plants/components/pages";
import { PlantPageLayout } from "@/modules/Plants/components/templates";
import { SearchPage } from "@/modules/Searching";
import { LoginPageContainer } from "@/modules/User/Auth";
import { ProfilePage } from "@/modules/User/Profile";

import "./core/featureFlags";

import "./App.css";

function App() {
  return (
    <ConfigProvider>
      <AntdApp>
        <RootMstProvider value={rootMstStore}>
          <UserProvider>
            <Router>
              <Routes>
                <Route path={routePatterns.index} element={<NavigateToDiariesPage />} />
                <Route path="/auth" element={<Navigate to="/auth/authorization" replace />} />
                <Route path="/auth/:formType?" element={<LoginPageContainer />} />

                <Route element={<PrivateRoute />}>
                  <Route element={<AppLayout />}>
                    <Route path={routePatterns.account + "/*"} element={<ProfilePage />} />
                    <Route path={routePatterns.search} element={<SearchPage />} />
                    <Route path={routePatterns.diaries} element={<DiariesPage />} />
                    <Route
                      path={routePatterns.diaryCreate}
                      element={<Navigate to={routes.diaries()} replace />}
                    />
                    <Route path={routePatterns.diaryEdit} element={<EditDiaryForm />} />
                    <Route path={routePatterns.plants} element={<PlantsPage />} />
                    <Route
                      path="/plant-groups"
                      element={<Navigate to={routes.plants("groups")} replace />}
                    />
                    <Route
                      path="/plant-batches"
                      element={<Navigate to={routes.plants("groups")} replace />}
                    />
                    <Route path={routePatterns.plantPublic} element={<PlantNestPage />} />
                    <Route path={routePatterns.locations} element={<LocationsPage />} />
                    <Route path={routePatterns.location} element={<LocationPage />} />
                    <Route
                      path={routePatterns.locationCreate}
                      element={<CreateLocationFormPage />}
                    />
                    <Route path={routePatterns.locationEdit} element={<EditLocationFormPage />} />
                    <Route path={routePatterns.cultivationUnits} element={<CultivationUnitsPage />} />
                    <Route path={routePatterns.cultivationUnit} element={<CultivationUnitPage />} />
                    <Route
                      path={routePatterns.cultivationUnitCreate}
                      element={<CreateCultivationUnitFormPage />}
                    />
                    <Route
                      path={routePatterns.cultivationUnitEdit}
                      element={<EditCultivationUnitFormPage />}
                    />
                    <Route element={<DiaryPageLayout />}>
                      <Route path={routePatterns.diary + "/*"} element={<DiaryPage />} />
                      <Route path={routePatterns.plantCreate} element={<CreatePlantPage />} />
                      <Route path={routePatterns.plantEdit} element={<EditPlantPage />} />
                      <Route element={<PlantPageLayout />}>
                        <Route path={routePatterns.plant} element={<PlantPage />} />
                        <Route path={routePatterns.plantDay} element={<PlantDayPage />} />
                      </Route>
                    </Route>
                  </Route>
                </Route>
              </Routes>
            </Router>
          </UserProvider>
        </RootMstProvider>
      </AntdApp>
    </ConfigProvider>
  );
}

export default App;
