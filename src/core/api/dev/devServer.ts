import FetchAdapter from "@pollyjs/adapter-fetch";
import XHRAdapter from "@pollyjs/adapter-xhr";
import { Polly } from "@pollyjs/core";
import LocalStoragePersister from "@pollyjs/persister-local-storage";

import { SIGN_IN_WITH_EMAIL_URL, SIGN_IN_WITH_LOGIN } from "@/core/urls";

import { tokensMock } from "@/core/api/dev/mocks";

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
};
