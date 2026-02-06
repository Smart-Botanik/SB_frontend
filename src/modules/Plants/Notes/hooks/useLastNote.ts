import { useReadLastNoteQuery } from "@/core/api";
import { useEffect } from "react";

export const useLastNote = (plantId?: string, currentNoteId?: string) => {
  const { data, isLoading } = useReadLastNoteQuery({ plantId: plantId ?? "", currentNoteId });

  useEffect(() => {}, []);

  return {
    lastNote: data?.lastNote,
    isLoading,
  };
};
