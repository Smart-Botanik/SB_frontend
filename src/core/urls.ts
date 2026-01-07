import { EAuthForm } from "@/core/enums";

// index
export const INDEX_PAGE = "/";
export const API_PREFIX_URL = "/api";

// auth
export const AUTH_PAGE = "/auth";
export const AUTH_PAGE_URL = AUTH_PAGE + "/:formType?";
export const AUTHRORIZATION_URL = AUTH_PAGE + "/" + EAuthForm.AUTHORIZATION;
export const SIGN_UP_PAGE_FULL_URL = AUTH_PAGE + "/" + EAuthForm.REGISTRATION;
export const SIGN_IN_WITH_EMAIL_URL = API_PREFIX_URL + "/auth/signInByEmail";
export const SIGN_IN_WITH_LOGIN = API_PREFIX_URL + "/auth/signInByLogin";
export const GET_USER_BY_TOKEN_URL = API_PREFIX_URL + "/auth/userByToken";
export const REFRESH_TOKEN_URL = API_PREFIX_URL + "/auth/refreshToken";

// user, account
export const ACCOUNT_URL = "/account";
export const LOGIN_URL = API_PREFIX_URL + "/auth/local";
export const REGISTRATION_URL = API_PREFIX_URL + LOGIN_URL + "/register";
export const CREATE_USER_URL = API_PREFIX_URL + "/users/create";
export const EDIT_USER_URL = API_PREFIX_URL + "/users/edit-user";

// diaries
export const DIARIES_URL = "/diaries";
export const COMMON_DIARY_URL = "/diary";
export const DIARY_URL = COMMON_DIARY_URL + "/:diaryId?";
export const EDIT_DIARY_URL = DIARY_URL + "/edit";
export const CREATE_DIARY_URL = DIARIES_URL + "/create";

export const DIARIES_API_URL = API_PREFIX_URL + DIARIES_URL;
export const DIARY_API_URL = API_PREFIX_URL + DIARY_URL;
export const CREATE_DIARY_API_URL = DIARIES_API_URL + "/create";
export const REPORT_DIARY_PAGE_URL = DIARY_URL + "/report";

// files
export const FILES_UPLOAD_URL = API_PREFIX_URL + "/upload";

// brands
export const COMMON_BRAND_URL = "/brand";
export const BRANDS_API_URL = API_PREFIX_URL + "/brands";
export const BRAND_URL = COMMON_BRAND_URL + "/:brandId";
export const GET_BRAND_AVATAR_URL = API_PREFIX_URL + BRAND_URL + "/avatar";

// products
export const PRODUCT_API_URL = API_PREFIX_URL + "/product";
export const PRODUCTS_API_URL = API_PREFIX_URL + "/products";
export const GET_PRODUCT_PREVIEW_API_URL = PRODUCT_API_URL + "/:productId/preview";

// plants (вложенные в diary)
export const COMMON_PLANT_URL = DIARY_URL + "/plant";
export const PLANT_URL = COMMON_PLANT_URL + "/:plantId?";
export const CREATE_PLANT_URL = COMMON_PLANT_URL + "/create";
export const EDIT_PLANT_URL = PLANT_URL + "/edit";

// tags
export const COMMON_TAGS_URL = "/tags";
export const TAGS_URL_API_URL = API_PREFIX_URL + COMMON_TAGS_URL;

// plants
// export const PLANTS_URL = "/plants";
// export const COMMON_PLANT_URL = "/plant";
// export const CREATE_PLANT_URL = PLANTS_URL + "/create";
// export const PLANT_URL = COMMON_PLANT_URL + "/:plantId?";
// export const EDIT_PLANT_URL = PLANT_URL + "/edit";
// export const REPORT_DIARY_PAGE_URL = PLANT_URL + "/report";
// export const EDIT_REPORT_PLANT_PAGE_URL = REPORT_PLANT_PAGE_URL + "/edit";
// export const PLANTS_API_URL = API_PREFIX_URL + "/plants";
// export const CREATE_PLANT_API_URL = PLANTS_API_URL + "/create";

// notes (вложенные в plant)
export const COMMON_NOTE_URL = PLANT_URL + "/note";
export const NOTE_URL = COMMON_NOTE_URL + "/:noteId?";
export const CREATE_NOTE_URL = COMMON_NOTE_URL + "/create";
export const EDIT_NOTE_URL = NOTE_URL + "/edit";
export const GET_DIARY_NOTES = DIARY_URL + "/notes";

export const REFRESH_TOKEN_LOCAL_STORAGE_KEY = "REFRESH_TOKEN_LOCAL_STORAGE_KEY";

// growers
export const GROWER_URL = "/grower/:growerId";

// search
export const SEARCH_PAGE_URL = "/search";

// graphql
export const GRAPHQL_URL = "/graphql";
