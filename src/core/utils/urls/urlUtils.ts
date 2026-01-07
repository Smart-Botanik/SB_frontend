import {
  ACCOUNT_URL,
  CREATE_NOTE_URL,
  DIARY_URL,
  EDIT_DIARY_URL,
  EDIT_NOTE_URL,
  GROWER_URL,
  NOTE_URL,
  PLANT_URL,
  CREATE_PLANT_URL,
  EDIT_PLANT_URL,
  REPORT_DIARY_PAGE_URL,
} from "@/core/urls";

export const buildUpUserAccountUrl = (userId = "") => ACCOUNT_URL + `/${userId}`;

const prepareDiaryPage = (url: string = "", diaryId: string) =>
  url.replace(":diaryId?", diaryId + "");

export const prepareGrowerUrl = (userId: string) => GROWER_URL.replace(/:growerId?/, userId + "");

export const buildUpDiaryPageUrl = (diaryId: string) => prepareDiaryPage(DIARY_URL, diaryId);
export const buildUpEditDiaryPage = (diaryId: string) => prepareDiaryPage(EDIT_DIARY_URL, diaryId);

export const matchDiaryPage = (url = "") => url.includes("/diary") && !url.includes("/note");
export const matchEditDiaryPage = (url = "") => url.includes("/diary") && url.includes("/edit");
export const matchViewDiaryPage = (url = "") => url.includes("/diary") && !url.includes("/edit");

export const buildUpReportPageUrl = (diaryId = "") =>
  prepareDiaryPage(REPORT_DIARY_PAGE_URL, diaryId);

// notes (вложенные в plant)
const prepareNotePage = (url = "", diaryId: string, plantId: string, noteId: string) => {
  return preparePlantPage(url, diaryId, plantId).replace(":noteId?", noteId);
};

export const buildUpCreateNotePage = (diaryId: string, plantId: string) =>
  preparePlantPage(CREATE_NOTE_URL, diaryId, plantId);

export const buildUpNoteUrl = (diaryId: string, plantId: string, noteId: string) =>
  prepareNotePage(NOTE_URL, diaryId, plantId, noteId);
export const buildUpEditNote = (diaryId: string, plantId: string, noteId: string) =>
  prepareNotePage(EDIT_NOTE_URL, diaryId, plantId, noteId);
export const matchNoteCreate = (url = "") => url.endsWith("/note/create");
export const matchNoteEdit = (url = "") => url.includes("/note") && url.endsWith("/edit");
export const matchNotePage = (url = "") => url.includes("/note");
export const matchNoteView = (url = "") => url.includes("/note") && !url.endsWith("/edit");

// Plant URLs
const preparePlantPage = (url: string = "", diaryId: string, plantId: string) => {
  return prepareDiaryPage(url, diaryId).replace(":plantId?", plantId);
};

export const buildUpPlantPageUrl = (diaryId: string, plantId: string) =>
  preparePlantPage(PLANT_URL, diaryId, plantId);

export const buildUpCreatePlantPage = (diaryId: string) =>
  prepareDiaryPage(CREATE_PLANT_URL, diaryId);

export const buildUpEditPlantPage = (diaryId: string, plantId: string) =>
  preparePlantPage(EDIT_PLANT_URL, diaryId, plantId);
