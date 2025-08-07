export const INDEX_PAGE = "/";

// account
export const ACCOUNT_URL = "/account";

// plants
export const PLANTS_URL = "/plants";
export const COMMON_PLANT_URL = "/plant";
export const CREATE_PLANT_URL = PLANTS_URL + "/create";
export const PLANT_URL = COMMON_PLANT_URL + "/:plantId?";
export const EDIT_PLANT_URL = PLANT_URL + "/edit";
export const REPORT_PLANT_PAGE_URL = PLANT_URL + "/report";
export const EDIT_REPORT_PLANT_PAGE_URL = REPORT_PLANT_PAGE_URL + "/edit";

// notes
export const COMMON_NOTE_URL = PLANT_URL + "/note";
export const NOTE_URL = COMMON_NOTE_URL + "/:noteId";
export const CREATE_NOTE_URL = COMMON_NOTE_URL + "/create";
export const EDIT_NOTE_URL = NOTE_URL + "/edit";
