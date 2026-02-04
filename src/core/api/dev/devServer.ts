import FetchAdapter from "@pollyjs/adapter-fetch";
import XHRAdapter from "@pollyjs/adapter-xhr";
import { Polly } from "@pollyjs/core";
import LocalStoragePersister from "@pollyjs/persister-local-storage";

import { backendUrls } from "@/core/routing/routes";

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
  server.post(backendUrls.auth.signInByEmail).intercept((req, res) => {
    res.status(200).json(tokensMock);
  });

  server.post(backendUrls.auth.signInByLogin).intercept((req, res) => {
    res.status(200).json(tokensMock);
  });
};
