export interface StrapiGraphQLError {
  message: string;
  path: string[];
  extensions: {
    code: string; // Например, 'FORBIDDEN', 'BAD_USER_INPUT'
    error: any; // Дополнительные детали ошибки, могут быть сложным объектом
    stacktrace?: string[];
  };
}

type DynamicPath<Type, Path extends string> = {
  [K in Path]: Type;
};

export interface StrapiGraphQLResponse<Type, Path extends string> {
  data: DynamicPath<Type, Path>;
  errors?: StrapiGraphQLError[];
}

export interface IMediaSrc {
  url: string;
}

export interface IAvatar {
  avatar: IMediaSrc;
}
