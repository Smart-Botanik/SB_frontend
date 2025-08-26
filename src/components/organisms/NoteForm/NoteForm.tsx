import React from "react";

import { Note } from "../Note";

export const NoteForm: React.FC = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <div style={{ width: "100%" }}>
        <Note />
      </div>
    </div>
  );
};
