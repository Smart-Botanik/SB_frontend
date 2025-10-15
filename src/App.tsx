import { Provider } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { PersistGate } from "redux-persist/integration/react";

import { LoginPageContainer } from "@/containers";
import { NavigateToDiariesPage, PrivateRoute } from "@/molecules";
import { UserProvider } from "@/organisms";
import { DiariesPage } from "@/pages";
import { AppLayout } from "@/templates";
import {
  ACCOUNT_URL,
  AUTH_PAGE_URL,
  CREATE_NOTE_URL,
  CREATE_DIARY_URL,
  EDIT_NOTE_URL,
  EDIT_DIARY_URL,
  INDEX_PAGE,
  NOTE_URL,
  DIARY_URL,
  DIARIES_URL,
  SEARCH_PAGE_URL,
} from "@/urls";

import { DiaryPage, DiaryPageLayout, CreateDiaryForm } from "./components/Diary";
import { CreateNoteForm, NotePage } from "./components/Notes";

import { useDiaries } from "@/hooks";
import { persistor, store } from "@/store";

import "./featureFlags";

import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        <UserProvider>
          <Router>
            <Routes>
              <Route path={INDEX_PAGE} element={<NavigateToDiariesPage />} />
              <Route path={AUTH_PAGE_URL} element={<LoginPageContainer />} />

              <Route element={<PrivateRoute />}>
                <Route element={<AppLayout />}>
                  <Route path={ACCOUNT_URL + "/*"} element={<div>PRofile Page</div>} />
                  <Route path={SEARCH_PAGE_URL} element={<div>Search Page</div>} />
                  <Route path={DIARIES_URL} element={<DiariesPage />} />
                  <Route path={CREATE_DIARY_URL} element={<CreateDiaryForm />} />
                  <Route element={<DiaryPageLayout />}>
                    <Route path={DIARY_URL} element={<DiaryPage />} />
                    <Route path={NOTE_URL} element={<NotePage />} />
                    <Route path={CREATE_NOTE_URL} element={<CreateNoteForm />} />
                    <Route path={EDIT_NOTE_URL} element={<CreateNoteForm />} />
                  </Route>
                </Route>
              </Route>

              {/* <Route element={<PrivateRoute />}>
                <Route path={NOTE_URL} element={<DiaryPage />} />
              </Route> */}
              {/* <Route element={<PrivateRoute />}>
                <Route path={COMMON_NOTE_URL} element={<DiaryPage />} />
              </Route> */}
              <Route element={<PrivateRoute />}>
                <Route path={CREATE_NOTE_URL} element={<DiaryPage />} />
              </Route>
              <Route element={<PrivateRoute />}>
                <Route path={EDIT_DIARY_URL} element={<DiaryPage />} />
              </Route>
            </Routes>
          </Router>
        </UserProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
