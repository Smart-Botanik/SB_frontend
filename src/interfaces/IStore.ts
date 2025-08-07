import type { IPlant } from "./IPlant";
import type { ILoadingStatus } from "./ILoading";
import type { IPublicUserData } from "./IUser";
import type { ITag } from "./ITag";
import type { ICommonStore } from "./ICommonStore";

export interface IPlantsStoreState {
  items: IPlant[];

  // Заменить на  RTK Query
  // loadingPlant: ILoadingStatus;
  // loadingPlants: ILoadingStatus;
  // creatingPlant: ILoadingStatus;
  // updatingPlant: ILoadingStatus;
  // deletingPlant: ILoadingStatus;
  deletingPlantId: string | null;
  exportingPlant: ILoadingStatus;

  // Заменить на RTK Query

  // creatingNote: ILoadingStatus;
  // updatingNote: ILoadingStatus;
  // deletingNote: ILoadingStatus;
}

export interface IUserStoreState {
  userData?: IPublicUserData | null;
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

export interface IPlantTagsStore extends ITagsStoreState {}
export interface ICommonTagsStore extends ITagsStoreState {}

export interface IStoreState {
  common: ICommonStore;
  user: IUserStoreState;
  plants: IPlantsStoreState;
  commonTags: ICommonTagsStore;
  plantTags: IPlantTagsStore;
}
