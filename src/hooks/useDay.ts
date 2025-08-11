import { useParams } from "react-router-dom";

import { useDiary } from "./useDiary";

export const useNote = () => {
  const { noteId } = useParams();
  const { diary } = useDiary();

  const currentNote = diary?.notes.find((note) => note.id === noteId);

  return {
    // currentNote,
  };
};
