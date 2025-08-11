import type { IDiary } from "./IDiary";
import type { ILoadingStatus } from "./ILoading";
import type { ILoggedUser } from "./IUser";
import type { ITag } from "./ITag";
import type { ICommonStore } from "./ICommonStore";

export interface IDiariesStoreState {
  items: IDiary[];

  // Заменить на  RTK Query
  // loadingPlant: ILoadingStatus;
  // loadingPlants: ILoadingStatus;
  // creatingPlant: ILoadingStatus;
  // updatingPlant: ILoadingStatus;
  // deletingPlant: ILoadingStatus;
  deletingDiaryId: string | null;
  exportingDiary: ILoadingStatus;

  // Заменить на RTK Query

  // creatingNote: ILoadingStatus;
  // updatingNote: ILoadingStatus;
  // deletingNote: ILoadingStatus;
}

export interface IUserStoreState {
  userData?: ILoggedUser | null;
  creating: ILoadingStatus;
  editing: ILoadingStatus;
  logging: ILoadingStatus;
}

export interface ITagsStoreState {
  items: ITag[];
  searchString: string;
  // editId: string | null;
  // isManagerOpened: boolean;
  // isCreatingMode: boolean;
  // isEditingMode: boolean;
  // creating: ILoadingStatus;
  // loading: ILoadingStatus;
  // updating: ILoadingStatus;
  // deleting: ILoadingStatus;
}

// export interface IPlantTagsStore extends ITagsStoreState {}
// export interface ICommonTagsStore extends ITagsStoreState {}

export interface IStoreState {
  common: ICommonStore;
  user: IUserStoreState;
  diaries: IDiariesStoreState;
  // commonTags: ICommonTagsStore;
  // plantTags: IPlantTagsStore;
}
