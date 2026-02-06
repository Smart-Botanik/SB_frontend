import type { ICommonStore } from "./ICommonStore";
import type { IDiary } from "./Diary/IDiary";
import type { ILoadingStatus } from "./ILoading";
import type { IPlantsStoreState } from "./IPlantsStore";
import type { ITag } from "./ITag";
import type { ILoggedUser } from "./IUser";

export interface IDiariesStoreState {
  deleteDiaryId: string | null;
  exportingDiary: ILoadingStatus;
}

export interface IUserStoreState {
  userData?: ILoggedUser | null;
  creating: ILoadingStatus;
  editing: ILoadingStatus;
  logging: ILoadingStatus;
}

export interface IStoreState {
  common: ICommonStore;
  user: IUserStoreState;
  diaries: IDiariesStoreState;
  plants: IPlantsStoreState;
}
