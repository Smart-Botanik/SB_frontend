import {
  ACCOUNT_URL,
  CREATE_NOTE_URL,
  EDIT_NOTE_URL,
  EDIT_PLANT_URL,
  EDIT_REPORT_PLANT_PAGE_URL,
  NOTE_URL,
  PLANT_URL,
  REPORT_PLANT_PAGE_URL,
  PLANTS_API_URL,
} from "@/urls";

export const buildUpUserAccountUrl = (userId = "") =>
  ACCOUNT_URL + `/${userId}`;

const preparePlantPage = (url: string = "", plantId: string) =>
  url.replace(/:plantId?[?]/, plantId + "");
export const buildUpPlantPageUrl = (plantId: string) =>
  preparePlantPage(PLANT_URL, plantId);
export const buildUpEditPlantPage = (plantId: string) =>
  preparePlantPage(EDIT_PLANT_URL, plantId);

export const matchPlantPage = (url = "") =>
  url.includes("/plant") && !url.includes("/note");
export const matchEditPlantPage = (url = "") =>
  url.includes("/plant") && url.includes("/edit");
export const matchViewPlantPage = (url = "") =>
  url.includes("/plant") && !url.includes("/edit");

export const buildUpReportPageUrl = (plantId = "") =>
  preparePlantPage(REPORT_PLANT_PAGE_URL, plantId);
export const buildUpEditPlantReport = (plantId = "") =>
  preparePlantPage(EDIT_REPORT_PLANT_PAGE_URL, plantId);
export const buildUpPlantIdApiUrl = (plantId = "") =>
  PLANTS_API_URL + `/${plantId}`;
export const buildUpUpdatePlantApiUrl = (plantId: string) =>
  buildUpPlantIdApiUrl(plantId) + `/update`;
export const buildUpDeletePlantApiUrl = (plantId: string) =>
  buildUpPlantIdApiUrl(plantId) + `/delete`;
export const buildUpExportPlantApiUrl = (plantId: string) =>
  buildUpPlantIdApiUrl(plantId) + "/export";

// notes
export const buildUpCreateNotePage = (plantId: string) =>
  preparePlantPage(CREATE_NOTE_URL, plantId);
const prepareNotePage = (url = "", plantId: string, noteId: string) =>
  preparePlantPage(url, plantId).replace(":noteId", noteId + "");
export const buildUpNoteUrl = (plantId: string, noteId: string) =>
  prepareNotePage(NOTE_URL, plantId, noteId);
export const buildUpEditNote = (plantId: string, noteId: string) =>
  prepareNotePage(EDIT_NOTE_URL, plantId, noteId);
export const matchNoteCreate = (url = "") => url.endsWith("/note/create");
export const matchNoteEdit = (url = "") =>
  url.includes("/note") && url.endsWith("/edit");
export const matchNotePage = (url = "") => url.includes("/note");
export const matchNoteView = (url = "") =>
  url.includes("/note") && !url.endsWith("/edit");
export const buildUpNoteApiUrl = (plantId: string) =>
  buildUpPlantIdApiUrl(plantId) + "/notes";
export const buildUpNoteIdApiUrl = (plantId: string, noteId: string) =>
  buildUpNoteApiUrl(plantId) + `/${noteId}`;
export const buildUpCreateNoteApiUrl = (plantId: string) =>
  buildUpNoteApiUrl(plantId) + "/create";
export const buildUpUpdateNoteApiUrl = (plantId: string, noteId: string) =>
  buildUpNoteIdApiUrl(plantId, noteId) + "/edit";
export const buildUpDeleteNoteApiUrl = (plantId: string, noteId: string) =>
  buildUpNoteIdApiUrl(plantId, noteId) + "/delete";
