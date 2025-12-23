import { useReadLastNoteQuery } from "@/core/api";

export const useLastNote = (diaryId?: string, currentNoteId?: string) => {
  const { data, isLoading } = useReadLastNoteQuery(
    { diaryId: diaryId ?? "", currentNoteId },
    { skip: !diaryId }
  );

  return {
    lastNote: data?.lastNote,
    isLoading,
  };
};
