export type ELocationStatus = "active" | "archived";
export type ELocationType = "indoor" | "outdoor" | "greenhouse";

export interface ILocation {
  id: string;
  name: string;
  status: ELocationStatus;
  type?: ELocationType;
  description?: string;
}

export interface ILocationDto extends Omit<ILocation, "id"> {
  documentId: string;
}
