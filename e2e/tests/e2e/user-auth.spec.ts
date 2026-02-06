import { test } from "@playwright/test";

test.describe("deprecated", () => {
  test("This suite was moved to repo root ./tests/e2e", async () => {
    test.skip();
  });
});
