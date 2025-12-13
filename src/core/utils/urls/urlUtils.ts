import {
  ACCOUNT_URL,
  CREATE_NOTE_URL,
  DIARY_URL,
  EDIT_DIARY_URL,
  EDIT_NOTE_URL,
  GROWER_URL,
  NOTE_URL,
  REPORT_DIARY_PAGE_URL,
} from "@/core/urls";

export const buildUpUserAccountUrl = (userId = "") => ACCOUNT_URL + `/${userId}`;

const prepareDiaryPage = (url: string = "", diaryId: string) =>
  url.replace(":diaryId", diaryId + "");

const prepareNotePage = (url = "", diaryId: string, noteId: string) => {
  console.log("prepareDiaryPage(url, diaryId)", prepareDiaryPage(url, diaryId));
  return prepareDiaryPage(url, diaryId).replace(":noteId", noteId + "");
};

export const prepareGrowerUrl = (userId: string) => GROWER_URL.replace(/:growerId?/, userId + "");

export const buildUpDiaryPageUrl = (diaryId: string) => prepareDiaryPage(DIARY_URL, diaryId);
export const buildUpEditDiaryPage = (diaryId: string) => prepareDiaryPage(EDIT_DIARY_URL, diaryId);

export const matchDiaryPage = (url = "") => url.includes("/diary") && !url.includes("/note");
export const matchEditDiaryPage = (url = "") => url.includes("/diary") && url.includes("/edit");
export const matchViewDiaryPage = (url = "") => url.includes("/diary") && !url.includes("/edit");

export const buildUpReportPageUrl = (diaryId = "") =>
  prepareDiaryPage(REPORT_DIARY_PAGE_URL, diaryId);

// notes
export const buildUpCreateNotePage = (diaryId: string) =>
  prepareDiaryPage(CREATE_NOTE_URL, diaryId);

export const buildUpNoteUrl = (diaryId: string, noteId: string) =>
  prepareNotePage(NOTE_URL, diaryId, noteId);
export const buildUpEditNote = (diaryId: string, noteId: string) =>
  prepareNotePage(EDIT_NOTE_URL, diaryId, noteId);
export const matchNoteCreate = (url = "") => url.endsWith("/note/create");
export const matchNoteEdit = (url = "") => url.includes("/note") && url.endsWith("/edit");
export const matchNotePage = (url = "") => url.includes("/note");
export const matchNoteView = (url = "") => url.includes("/note") && !url.endsWith("/edit");
