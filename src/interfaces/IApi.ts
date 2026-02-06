export interface IPagination {
  page: number;
  pageSize: number;
  total: number;
  pageCount: number;
}

export type TPaginationParams = Pick<IPagination, "page" | "pageSize">;

export interface IGraphQLCollectionPaginated<T> {
  nodes: T[];
  pageInfo: IPagination;
}

export interface IMediaSrc {
  url: string;
}

// Универсальный интерфейс для GraphQL ответов
// Пример использования: IGraphQLResponse<IDiary, 'diary'>
// Результат: { data: { diary: IDiary } }
export interface IGraphQLResponse<T, K extends string> {
  data: Record<K, T>;
}

// Интерфейс для коллекций с connection-style пагинацией
export type TGraphQLCollectionResponse<T, N extends string> = IGraphQLResponse<
  IGraphQLCollectionPaginated<T>,
  `${N}_connection`
>;
