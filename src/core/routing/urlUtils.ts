import { matchPath } from "react-router-dom";

import { routePatterns } from "./routes";

export const matchNoteCreate = (url = "") => {
  return !!matchPath({ path: routePatterns.noteCreate, end: true }, url);
};

export const matchNoteEdit = (url = "") => {
  return !!matchPath({ path: routePatterns.noteEdit, end: true }, url);
};
