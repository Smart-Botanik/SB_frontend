import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import { NavigateToDiariesPage, PrivateRoute } from "@/molecules";
import { UserProvider } from "@/organisms";
import { DiariesPage } from "@/pages";
import { LoginPageContainer } from "@/containers";

import { CreateDiaryForm } from "./components/Diary/organisms";
import { DiaryPage } from "./components/Diary/pages";

import { persistor, store } from "@/store";
import {
  ACCOUNT_URL,
  AUTH_PAGE_URL,
  COMMON_NOTE_URL,
  CREATE_NOTE_URL,
  CREATE_DIARY_URL,
  EDIT_NOTE_URL,
  EDIT_DIARY_URL,
  INDEX_PAGE,
  NOTE_URL,
  DIARY_URL,
  DIARIES_URL,
} from "@/urls";

import "./App.css";
import { AppLayout } from "./components/templates";

function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        <UserProvider>
          <Router>
            <Routes>
              <Route path={AUTH_PAGE_URL} element={<LoginPageContainer />} />
              <Route path={ACCOUNT_URL + "/*"} element={<div>123</div>} />
              <Route path={INDEX_PAGE} element={<NavigateToDiariesPage />} />

              <Route element={<PrivateRoute />}>
                <Route element={<AppLayout />}>
                  <Route path={DIARIES_URL} element={<DiariesPage />} />
                  <Route
                    path={CREATE_DIARY_URL}
                    element={<CreateDiaryForm />}
                  />
                  <Route path={DIARY_URL} element={<DiaryPage />} />
                </Route>
              </Route>

              <Route element={<PrivateRoute />}>
                <Route path={NOTE_URL} element={<DiaryPage />} />
              </Route>
              <Route element={<PrivateRoute />}>
                <Route path={COMMON_NOTE_URL} element={<DiaryPage />} />
              </Route>
              <Route element={<PrivateRoute />}>
                <Route path={CREATE_NOTE_URL} element={<DiaryPage />} />
              </Route>
              <Route element={<PrivateRoute />}>
                <Route path={EDIT_DIARY_URL} element={<DiaryPage />} />
              </Route>
              <Route element={<PrivateRoute />}>
                <Route path={EDIT_NOTE_URL} element={<DiaryPage />} />
              </Route>
            </Routes>
          </Router>
        </UserProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
