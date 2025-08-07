import { useParams } from "react-router-dom";

import { usePlant } from "./usePlant";

export const useNote = () => {
  const { noteId } = useParams();
  const { plant } = usePlant();

  const currentNote = plant?.notes.find((note) => note.id === noteId);

  return {
    // currentNote,
  };
};
