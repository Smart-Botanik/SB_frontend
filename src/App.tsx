import { Provider } from "react-redux";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { ConfigProvider, App as AntdApp } from "antd";
import { PersistGate } from "redux-persist/integration/react";

import { AppLayout, NavigateToDiariesPage, PrivateRoute, UserProvider } from "@/core/components";
import { routePatterns } from "@/core/routing/routes";
import { persistor, store } from "@/core/store";
import {
  CreateDiaryForm,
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
  CreatePlantPage,
  EditPlantPage,
  PlantBatchesPage,
  PlantsPage,
  PlantDayPage,
  PlantPage,
  PlantNestPage,
} from "@/modules/Plants/components/pages";
import { PlantPageLayout } from "@/modules/Plants/components/templates";
import { CreateNotePage, EditNotePage } from "@/modules/Plants/Note";
import { SearchPage } from "@/modules/Searching";
import { LoginPageContainer } from "@/modules/User/Auth";
import { ProfilePage } from "@/modules/User/Profile";

import "./core/featureFlags";

import "./App.css";

function App() {
  return (
    <ConfigProvider>
      <AntdApp>
        <Provider store={store}>
          <PersistGate persistor={persistor} loading={null}>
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
                      <Route path={routePatterns.diaryCreate} element={<CreateDiaryForm />} />
                      <Route path={routePatterns.diaryEdit} element={<EditDiaryForm />} />
                      <Route path={routePatterns.plants} element={<PlantsPage />} />
                      <Route path={routePatterns.plantBatches} element={<PlantBatchesPage />} />
                      <Route path={routePatterns.plantPublic} element={<PlantNestPage />} />
                      <Route path={routePatterns.locations} element={<LocationsPage />} />
                      <Route path={routePatterns.location} element={<LocationPage />} />
                      <Route
                        path={routePatterns.locationCreate}
                        element={<CreateLocationFormPage />}
                      />
                      <Route path={routePatterns.locationEdit} element={<EditLocationFormPage />} />
                      <Route element={<DiaryPageLayout />}>
                        <Route path={routePatterns.diary + "/*"} element={<DiaryPage />} />
                        <Route path={routePatterns.plantCreate} element={<CreatePlantPage />} />
                        <Route path={routePatterns.plantEdit} element={<EditPlantPage />} />
                        <Route element={<PlantPageLayout />}>
                          <Route path={routePatterns.plant} element={<PlantPage />} />
                          <Route path={routePatterns.plantDay} element={<PlantDayPage />} />
                          <Route path={routePatterns.noteCreate} element={<CreateNotePage />} />
                          <Route path={routePatterns.noteEdit} element={<EditNotePage />} />
                        </Route>
                      </Route>
                    </Route>
                  </Route>
                </Routes>
              </Router>
            </UserProvider>
          </PersistGate>
        </Provider>
      </AntdApp>
    </ConfigProvider>
  );
}

export default App;
