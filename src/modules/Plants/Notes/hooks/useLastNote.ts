import { useReadLastNoteQuery } from "@/core/api";

export const useLastNote = (plantId?: string, currentNoteId?: string) => {
  const { data, isLoading } = useReadLastNoteQuery(
    { plantId: plantId ?? "", currentNoteId },
    { skip: !plantId }
  );

  return {
    lastNote: data?.lastNote,
    isLoading,
  };
};
