import { Provider } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { ConfigProvider, App as AntdApp } from "antd";
import { PersistGate } from "redux-persist/integration/react";

import { AppLayout, NavigateToDiariesPage, PrivateRoute, UserProvider } from "@/core/components";
import { persistor, store } from "@/core/store";
import {
  ACCOUNT_URL,
  AUTH_PAGE_URL,
  CREATE_NOTE_URL,
  CREATE_DIARY_URL,
  CREATE_PLANT_URL,
  EDIT_NOTE_URL,
  EDIT_DIARY_URL,
  EDIT_PLANT_URL,
  INDEX_PAGE,
  DIARY_URL,
  DIARIES_URL,
  PLANT_URL,
  SEARCH_PAGE_URL,
} from "@/core/urls";
import {
  DiaryPage,
  DiaryPageLayout,
  CreateDiaryForm,
  CreatePlantForm,
  EditDiaryForm,
  EditPlantForm,
  DiariesPage,
  PlantPage,
} from "@/modules/Diary";
import { CreateNoteForm, EditNoteForm } from "@/modules/Plants/Note";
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
                  <Route path={INDEX_PAGE} element={<NavigateToDiariesPage />} />
                  <Route path={AUTH_PAGE_URL} element={<LoginPageContainer />} />

                  <Route element={<PrivateRoute />}>
                    <Route element={<AppLayout />}>
                      <Route path={ACCOUNT_URL + "/*"} element={<ProfilePage />} />
                      <Route path={SEARCH_PAGE_URL} element={<SearchPage />} />
                      <Route path={DIARIES_URL} element={<DiariesPage />} />
                      <Route path={CREATE_DIARY_URL} element={<CreateDiaryForm />} />
                      <Route path={EDIT_DIARY_URL} element={<EditDiaryForm />} />
                      <Route element={<DiaryPageLayout />}>
                        <Route path={DIARY_URL + "/*"} element={<DiaryPage />} />
                        <Route path={PLANT_URL + "/*"} element={<PlantPage />} />
                        <Route path={CREATE_PLANT_URL} element={<CreatePlantForm />} />
                        <Route path={EDIT_PLANT_URL} element={<EditPlantForm />} />
                        <Route path={CREATE_NOTE_URL} element={<CreateNoteForm />} />
                        <Route path={EDIT_NOTE_URL} element={<EditNoteForm />} />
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
