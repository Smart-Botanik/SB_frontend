import { Polly } from "@pollyjs/core";
import FetchAdapter from "@pollyjs/adapter-fetch";
import XHRAdapter from "@pollyjs/adapter-xhr";
import LocalStoragePersister from "@pollyjs/persister-local-storage";

import {
  BRANDS_API_URL,
  DIARY_API_URL,
  DIARIES_API_URL,
  GET_USER_BY_TOKEN_URL,
  PRODUCTS_API_URL,
  SIGN_IN_WITH_EMAIL_URL,
  SIGN_IN_WITH_LOGIN,
  GET_PLANT_PREVIEW_API_URL,
  GET_PRODUCT_PREVIEW_API_URL,
  TAGS_URL_API_URL,
  GET_DIARY_NOTES,
} from "@/urls";
import { loggedUserMock, tokensMock } from "@/mocks";
import {
  generateDiariesPreviews,
  generateDiary,
  generateDiaryPreview,
  generateProducts,
  generateSeedBrands,
  generatePlantPreview,
  generateProductPreview,
  tagsExample,
  generateNotes,
} from "@/examples";
// import { tagsExample } from "./examples";

export const setupDevServer = () => {
  Polly.register(FetchAdapter);
  Polly.register(XHRAdapter);
  Polly.register(LocalStoragePersister);

  const { server } = new Polly("Grow Board", {
    adapters: ["fetch", "xhr"],
    persister: "local-storage",
    logLevel: "info",
  });

  // work with user
  server.post(SIGN_IN_WITH_EMAIL_URL).intercept((req, res) => {
    res.status(200).json(tokensMock);
  });

  server.post(SIGN_IN_WITH_LOGIN).intercept((req, res) => {
    res.status(200).json(tokensMock);
  });

  server.get(GET_USER_BY_TOKEN_URL).intercept((req, res) => {
    res.status(200).json(loggedUserMock);
  });

  // diaries
  server.get(DIARY_API_URL).intercept((req, res) => {
    res.status(200).json(generateDiary());
  });

  server.get(DIARIES_API_URL).intercept((req, res) => {
    res.status(200).json(generateDiariesPreviews(10));
  });

  // brands
  server.get(BRANDS_API_URL).intercept((req, res) => {
    // const params = new URLSearchParams(req.pathname, req.query);
    console.log("req.params     ------- ", req.query);
    // const category = JSON.parse(JSON.stringify(req.query)).category;

    res.status(200).json(generateSeedBrands(10));
  });

  // products
  server.get(PRODUCTS_API_URL).intercept((req, res) => {
    console.log("req.params", req.params);

    res.status(200).json(generateProducts(10));
  });

  server.get(GET_PRODUCT_PREVIEW_API_URL).intercept((req, res) => {
    res.status(200).json(generateProductPreview());
  });

  server.get(TAGS_URL_API_URL).intercept((req, res) => {
    res.status(200).json(tagsExample);
  });

  // notes
  server.get(GET_DIARY_NOTES).intercept((req, res) => {
    res.status(200).json(generateNotes(15));
  });
};
