export interface IBrand {
  id: string;
  avatar: string;
  name: string;
}

export interface IReadBrandsDto {
  query: string;
  category?: EProductType;
}
