import { generatePath } from "react-router-dom";

export const routePatterns = {
  index: "/",

  auth: "/auth/:formType?",
  authRoot: "/auth",

  account: "/account",
  search: "/search",

  diaries: "/diaries",
  diaryCreate: "/diaries/create",

  plants: "/plants",
  plantBatches: "/plant-batches",
  plantPublic: "/plants/:plantId",

  locations: "/locations",
  location: "/locations/:locationId",
  locationCreate: "/locations/create",
  locationEdit: "/locations/:locationId/edit",

  diary: "/diary/:diaryId",
  diaryEdit: "/diary/:diaryId/edit",

  plantCreate: "/diary/:diaryId/plant/create",
  plant: "/diary/:diaryId/plant/:plantId",
  plantDay: "/diary/:diaryId/plant/:plantId/day/:date",
  plantEdit: "/diary/:diaryId/plant/:plantId/edit",

  noteCreate: "/diary/:diaryId/plant/:plantId/note/create",
  note: "/diary/:diaryId/plant/:plantId/note/:noteId",
  noteEdit: "/diary/:diaryId/plant/:plantId/note/:noteId/edit",
} as const;

export const routes = {
  index: () => routePatterns.index,

  authRoot: () => routePatterns.authRoot,
  auth: (formType?: string) =>
    formType ? `${routePatterns.authRoot}/${formType}` : routePatterns.authRoot,

  account: () => routePatterns.account,
  search: () => routePatterns.search,

  diaries: () => routePatterns.diaries,
  diaryCreate: () => routePatterns.diaryCreate,

  plants: () => routePatterns.plants,
  plantBatches: () => routePatterns.plantBatches,
  plantPublic: (plantId: string) =>
    generatePath(routePatterns.plantPublic, { plantId }),

  locations: () => routePatterns.locations,
  location: (locationId: string) => generatePath(routePatterns.location, { locationId }),
  locationCreate: () => routePatterns.locationCreate,
  locationEdit: (locationId: string) => generatePath(routePatterns.locationEdit, { locationId }),

  diary: (diaryId: string) => generatePath(routePatterns.diary, { diaryId }),
  diaryEdit: (diaryId: string) => generatePath(routePatterns.diaryEdit, { diaryId }),

  plantCreate: (diaryId: string) => generatePath(routePatterns.plantCreate, { diaryId }),
  plant: (diaryId: string, plantId: string) =>
    generatePath(routePatterns.plant, { diaryId, plantId }),
  plantDay: (diaryId: string, plantId: string, date: string) =>
    generatePath(routePatterns.plantDay, { diaryId, plantId, date }),
  plantEdit: (diaryId: string, plantId: string) =>
    generatePath(routePatterns.plantEdit, { diaryId, plantId }),

  noteCreate: (diaryId: string, plantId: string) =>
    generatePath(routePatterns.noteCreate, { diaryId, plantId }),
  note: (diaryId: string, plantId: string, noteId: string) =>
    generatePath(routePatterns.note, { diaryId, plantId, noteId }),
  noteEdit: (diaryId: string, plantId: string, noteId: string) =>
    generatePath(routePatterns.noteEdit, { diaryId, plantId, noteId }),
} as const;

export const backendUrls = {
  apiPrefix: "/api",

  graphql: "/graphql",
  /** Nest `MediaController`: multipart поле `file`. */
  upload: "/media/upload",

  auth: {
    signInByLogin: "/api/auth/signInByLogin",
    signInByEmail: "/api/auth/signInByEmail",
    userByToken: "/api/auth/userByToken",
    refreshToken: "/api/auth/refreshToken",
  },
} as const;
