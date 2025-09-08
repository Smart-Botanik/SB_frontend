export interface ITag {
  id: string;
  name: string;
  icon: string;
  type: "training" | "common";
}

export interface ITagService {
  getTags: () => Promise<ITag[]>;
}
