import { Polly } from "@pollyjs/core";
import FetchAdapter from "@pollyjs/adapter-fetch";
import XHRAdapter from "@pollyjs/adapter-xhr";
import LocalStoragePersister from "@pollyjs/persister-local-storage";

import {
  BRANDS_API_URL,
  DIARIES_API_URL,
  GET_USER_BY_TOKEN_URL,
  PRODUCTS_API_URL,
  SIGN_IN_WITH_EMAIL_URL,
  SIGN_IN_WITH_LOGIN,
} from "@/urls";
import { loggedUserMock, tokensMock } from "@/mocks";
import { generateBrands, generateDiaries, generateProducts } from "@/examples";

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
  server.get(DIARIES_API_URL).intercept((req, res) => {
    res.status(200).json(generateDiaries(10));
  });

  // brands
  server.get(BRANDS_API_URL).intercept((req, res) => {
    res.status(200).json(generateBrands(10));
  });

  // products
  server.get(PRODUCTS_API_URL).intercept((req, res) => {
    res.status(200).json(generateProducts(10));
  });
};
