export interface StrapiGraphQLError {
  message: string;
  path: string[];
  extensions: {
    code: string; // Например, 'FORBIDDEN', 'BAD_USER_INPUT'
    error: any; // Дополнительные детали ошибки, могут быть сложным объектом
    stacktrace?: string[];
  };
}

export interface StrapiGraphQLResponse<Type, Path extends string> {
  data: {
    [K in Path]: Type;
  };
  errors?: StrapiGraphQLError[];
}

export interface IMediaSrc {
  url: string;
}

export interface IAvatar {
  avatar: IMediaSrc;
}
