import type { IDiary } from "./Diary/IDiary";
import type { ICommonStore } from "./ICommonStore";
import type { ILoadingStatus } from "./ILoading";
import type { IPlantsStoreState } from "./IPlantsStore";
import type { ITag } from "./ITag";

export interface IDiariesStoreState {
  deleteDiaryId: string | null;
  exportingDiary: ILoadingStatus;
}

export interface IStoreState {
  common: ICommonStore;
  diaries: IDiariesStoreState;
  plants: IPlantsStoreState;
}
