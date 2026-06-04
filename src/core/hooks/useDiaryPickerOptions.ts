import { useEffect } from "react";

import { useRootMstStore } from "@/core/store-mst/provider";

/** Diary options for selects (plants batch modal, etc.). Wrap consumer in `observer()`. */
export const useDiaryPickerOptions = () => {
  const store = useRootMstStore();
  const ui = store.diariesPickerUi;

  useEffect(() => {
    void store.fetchDiariesForPicker();
  }, [store]);

  const options = ui.orderedIds.map((id: string) => {
    const diary = store.diaries.get(id);
    return {
      value: id,
      label: diary?.title?.trim() || `Дневник ${id.slice(0, 8)}…`,
    };
  });

  return {
    options,
    isLoading: ui.isLoading,
    error: ui.error,
  };
};
