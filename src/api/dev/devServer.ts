import { Polly } from "@pollyjs/core";
import FetchAdapter from "@pollyjs/adapter-fetch";
import XHRAdapter from "@pollyjs/adapter-xhr";
import LocalStoragePersister from "@pollyjs/persister-local-storage";

import {
  GET_USER_BY_TOKEN_URL,
  SIGN_IN_WITH_EMAIL_URL,
  SIGN_IN_WITH_LOGIN,
  DIARIES_API_URL,
} from "@/urls";
import { loggedUserMock, tokensMock } from "@/mocks";
import { generateDiaries } from "@/examples";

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
};
