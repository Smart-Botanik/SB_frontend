import { Provider } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { PersistGate } from "redux-persist/integration/react";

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

import {
  DiaryPage,
  DiaryPageLayout,
  CreateDiaryForm,
  EditDiaryForm,
  DiariesPage,
} from "./components/Diary";
import { NavigateToDiariesPage } from "./components/molecules";
import { PrivateRoute } from "./components/molecules";
import { CreateNoteForm, EditNoteForm, NotePage } from "./components/Notes";
import { UserProvider } from "./components/organisms";
import { ProfilePage } from "./components/Profile";
import { LoginPageContainer } from "./containers";
import { SearchPage } from "./Searching";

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
                  <Route path={ACCOUNT_URL + "/*"} element={<ProfilePage />} />
                  <Route path={SEARCH_PAGE_URL} element={<SearchPage />} />
                  <Route path={DIARIES_URL} element={<DiariesPage />} />
                  <Route path={CREATE_DIARY_URL} element={<CreateDiaryForm />} />
                  <Route path={EDIT_DIARY_URL} element={<EditDiaryForm />} />
                  <Route element={<DiaryPageLayout />}>
                    <Route path={DIARY_URL} element={<DiaryPage />} />
                    <Route path={NOTE_URL} element={<NotePage />} />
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
  );
}

export default App;
