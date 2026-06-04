import { describe, expect, it } from "vitest";

import { createAppMstRootStore } from "./createAppMstRootStore";

describe("createAppMstRootStore", () => {
  it("creates root store with gql client", () => {
    const store = createAppMstRootStore();
    expect(store.fetchDiariesPage).toBeTypeOf("function");
    expect(store.createDiary).toBeTypeOf("function");
    expect(store.deleteDiary).toBeTypeOf("function");
    expect(store.createDiaryEvent).toBeTypeOf("function");
    expect(store.fetchPlants).toBeTypeOf("function");
    expect(store.createPlantGroup).toBeTypeOf("function");
    expect(store.fetchLocations).toBeTypeOf("function");
    expect(store.createLocation).toBeTypeOf("function");
  });
});
