import React from "react";
import { useParams, useLocation } from "react-router-dom";

import { matchNoteCreate, matchNoteEdit, matchNoteView } from "@/utils";

// import { useAppRouter } from "@/hooks";
import { DeletePlantModalConainer } from "@/containers";

import { Note } from "../Note";
import { CreateNoteForm } from "../CreateNoteForm";

export const NoteForm: React.FC = () => {
  const location = useLocation();
  const { noteId, plantId } = useParams();
  const isNoteCreatePage = matchNoteCreate(location.pathname);
  const isNoteEditPage = matchNoteEdit(location.pathname);
  const isNoteViewPage = matchNoteView(location.pathname);
  // const { goToEditNotePage, goToViewNotePage } = useAppRouter();

  const isEditMode = isNoteEditPage;
  const isViewMode = isNoteViewPage;

  // const handleEditMode = useCallback(() => {
  //   goToEditNotePage(noteId);
  // }, [goToEditNotePage, plantId, noteId]);
  // const handleViewMode = useCallback(() => {
  //   goToViewNotePage(noteId);
  // }, [noteId, goToViewNotePage, plantId]);

  if (isNoteCreatePage) {
    return <CreateNoteForm />;
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <div style={{ width: "100%" }}>
        {isViewMode && <Note />}
        {isEditMode && <CreateNoteForm />}
      </div>
      {/* {!isNoteCreatePage && (
        <div
          style={{
            width: '140px',
          }}
        >
          <ToolPanel
            isEditMode={isEditMode}
            isViewMode={isViewMode}
            onClickEdit={handleEditMode}
            onClickView={() => handleViewMode()}
            onClickDelete={() => console.log('asdasdasd')}
          />
        </div>
      )} */}
      <DeletePlantModalConainer />
    </div>
  );
};
