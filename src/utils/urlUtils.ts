import {
  ACCOUNT_URL,
  CREATE_NOTE_URL,
  DIARY_API_URL,
  DIARY_URL,
  EDIT_DIARY_URL,
  EDIT_NOTE_URL,
  GET_BRAND_AVATAR_URL,
  GET_DIARY_NOTES,
  GET_PRODUCT_PREVIEW_API_URL,
  GROWER_URL,
  NOTE_URL,
  REPORT_DIARY_PAGE_URL,
} from "@/urls";

import type { IPagination } from "../interfaces";

export const buildUpUserAccountUrl = (userId = "") =>
  ACCOUNT_URL + `/${userId}`;

const prepareDiaryPage = (url: string = "", diaryId: string) =>
  url.replace(":diaryId", diaryId + "");

const prepareNotePage = (url = "", diaryId: string, noteId: string) => {
  console.log("prepareDiaryPage(url, diaryId)", prepareDiaryPage(url, diaryId));
  return prepareDiaryPage(url, diaryId).replace(":noteId", noteId + "");
};

const prepareProductPreviewUrl = (url = "", productId: string) =>
  url.replace(":productId", productId + "");
export const prepareBrandUrl = (url = "", brandId: string) =>
  url.replace(":brandId", brandId);

export const prepareGrowerUrl = (userId: string) =>
  GROWER_URL.replace(/:growerId?/, userId + "");

export const buildUpDiaryPageUrl = (diaryId: string) =>
  prepareDiaryPage(DIARY_URL, diaryId);
export const buildUpEditDiaryPage = (diaryId: string) =>
  prepareDiaryPage(EDIT_DIARY_URL, diaryId);

export const matchDiaryPage = (url = "") =>
  url.includes("/diary") && !url.includes("/note");
export const matchEditDiaryPage = (url = "") =>
  url.includes("/diary") && url.includes("/edit");
export const matchViewDiaryPage = (url = "") =>
  url.includes("/diary") && !url.includes("/edit");

export const buildUpReportPageUrl = (diaryId = "") =>
  prepareDiaryPage(REPORT_DIARY_PAGE_URL, diaryId);
// export const buildUpEditPlantReport = (plantId = "") =>
//   prepareDiaryPage(EDIT_REPORT_PLANT_PAGE_URL, plantId);
export const buildUpDiaryIdApiUrl = (diaryId = "") =>
  prepareDiaryPage(DIARY_API_URL, diaryId);
export const buildUpUpdateDiaryApiUrl = (diaryId: string) =>
  buildUpDiaryIdApiUrl(diaryId) + `/update`;
export const buildUpDeleteDiaryApiUrl = (diaryId: string) =>
  buildUpDiaryIdApiUrl(diaryId) + `/delete`;
export const buildUpExportDiaryApiUrl = (diaryId: string) =>
  buildUpDiaryIdApiUrl(diaryId) + "/export";

// notes
export const buildUpCreateNotePage = (diaryId: string) =>
  prepareDiaryPage(CREATE_NOTE_URL, diaryId);
export const buildUpGetNotes = (diaryId: string, pagination: IPagination) =>
  prepareDiaryPage(GET_DIARY_NOTES, diaryId) +
  `?limit=${pagination.limit}&page=${pagination.start}`;

export const buildUpNoteUrl = (diaryId: string, noteId: string) =>
  prepareNotePage(NOTE_URL, diaryId, noteId);
export const buildUpEditNote = (diaryId: string, noteId: string) =>
  prepareNotePage(EDIT_NOTE_URL, diaryId, noteId);
export const matchNoteCreate = (url = "") => url.endsWith("/note/create");
export const matchNoteEdit = (url = "") =>
  url.includes("/note") && url.endsWith("/edit");
export const matchNotePage = (url = "") => url.includes("/note");
export const matchNoteView = (url = "") =>
  url.includes("/note") && !url.endsWith("/edit");
export const buildUpNoteApiUrl = (diaryId: string) =>
  buildUpDiaryIdApiUrl(diaryId) + "/notes";
export const buildUpNoteIdApiUrl = (diaryId: string, noteId: string) =>
  buildUpNoteApiUrl(diaryId) + `/${noteId}`;
export const buildUpCreateNoteApiUrl = (diaryId: string) =>
  buildUpNoteApiUrl(diaryId) + "/create";
export const buildUpUpdateNoteApiUrl = (diaryId: string, noteId: string) =>
  buildUpNoteIdApiUrl(diaryId, noteId) + "/edit";
export const buildUpDeleteNoteApiUrl = (diaryId: string, noteId: string) =>
  buildUpNoteIdApiUrl(diaryId, noteId) + "/delete";
export const buildUpProductPreviewApiUrl = (productId: string) =>
  prepareProductPreviewUrl(GET_PRODUCT_PREVIEW_API_URL, productId);

export const buildUpBrandApiUrl = (brandId: string) =>
  prepareBrandUrl(GET_BRAND_AVATAR_URL, brandId);
