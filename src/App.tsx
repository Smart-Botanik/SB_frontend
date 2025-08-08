import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import { NavigateToPlantsPage, PrivateRoute } from "@/molecules";
import { CreatePlantForm, UserProvider } from "@/organisms";
import { PlantPage, PlantsPage, ReportPlantPage } from "@/pages";
import { LoginPageContainer } from "@/containers";

import { persistor, store } from "@/store";
import {
  ACCOUNT_URL,
  AUTH_PAGE_URL,
  COMMON_NOTE_URL,
  CREATE_NOTE_URL,
  CREATE_PLANT_URL,
  EDIT_NOTE_URL,
  EDIT_PLANT_URL,
  EDIT_REPORT_PLANT_PAGE_URL,
  INDEX_PAGE,
  NOTE_URL,
  PLANT_URL,
  PLANTS_URL,
  REPORT_PLANT_PAGE_URL,
} from "@/urls";

import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        <UserProvider>
          <Router>
            <Routes>
              <Route path={AUTH_PAGE_URL} element={<LoginPageContainer />} />
              <Route path={CREATE_PLANT_URL} element={<CreatePlantForm />} />
              <Route path={ACCOUNT_URL + "/*"} element={<div>123</div>} />
              <Route path={INDEX_PAGE} element={<NavigateToPlantsPage />} />
              <Route element={<PrivateRoute />}>
                <Route path={PLANTS_URL} element={<PlantsPage />} />
              </Route>

              <Route element={<PrivateRoute />}>
                <Route path={PLANT_URL} element={<PlantPage />} />
              </Route>
              <Route element={<PrivateRoute />}>
                <Route
                  path={REPORT_PLANT_PAGE_URL}
                  element={<ReportPlantPage />}
                />
              </Route>
              <Route element={<PrivateRoute />}>
                <Route
                  path={REPORT_PLANT_PAGE_URL}
                  element={<ReportPlantPage />}
                />
              </Route>
              <Route element={<PrivateRoute />}>
                <Route
                  path={EDIT_REPORT_PLANT_PAGE_URL}
                  element={<ReportPlantPage />}
                />
              </Route>
              <Route element={<PrivateRoute />}>
                <Route path={NOTE_URL} element={<PlantPage />} />
              </Route>
              <Route element={<PrivateRoute />}>
                <Route path={COMMON_NOTE_URL} element={<PlantPage />} />
              </Route>
              <Route element={<PrivateRoute />}>
                <Route path={CREATE_NOTE_URL} element={<PlantPage />} />
              </Route>
              <Route element={<PrivateRoute />}>
                <Route path={EDIT_PLANT_URL} element={<PlantPage />} />
              </Route>
              <Route element={<PrivateRoute />}>
                <Route path={EDIT_NOTE_URL} element={<PlantPage />} />
              </Route>
            </Routes>
          </Router>
        </UserProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
