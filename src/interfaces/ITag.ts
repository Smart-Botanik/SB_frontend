export interface ITag {
  id: string;
  created: string;
  color: string;
  title: string;
}

export interface ITagCommunityVersion {
  id: string;
  created: string;
  title: string;
}

export interface ITagForm extends Omit<ITag, "id"> {}

export interface ICreateCommonTagsDto extends ITagForm {}

export interface IReadCommonTagsDto {
  userId: string;
}

export interface IUpdateCommonTagsDto extends ITag {}

export interface IDeleteCommonTagDto {
  userId: string;
  tagId: string;
}

// export interface ICreateDiaryTagDto extends ICreateCommonTagsDto {
//   plantId: string;
// }

// export interface IReadPlantTagDto extends IReadCommonTagsDto {
//   plantId: string;
// }

// export interface IUpdatePlantTagDto {
//   plantId: string;
//   tag: ITag;
// }

// export interface IDeletePlantTagDto extends IDeleteCommonTagDto {
//   plantId: string;
// }
