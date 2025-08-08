interface IUserData {
  email: string;
  username: string;
}

export interface IPublicUserData extends IUserData {
  id: string;
  avatarSrc?: string;
  createdAt: string;
}

export interface IRegistrationForm extends IUserData {
  password: string;
  repeatedPassword: string;
}

export interface ILoginForm extends IUserData {
  password: string;
}

export interface IUserUpdateRequestDto extends IUserData {
  newPassword: string;
  oldPassword: string;
}

export interface IUserCreateRequestDto extends ILoginForm {}

export interface IUserCreateResponseDto {
  jwt: string;
  user: {
    id: string;
    createdAt: string;
    email: string;
    username: string;
  };
}

export interface IAuthor extends IPublicUserData {}
export interface IGrower extends IPublicUserData {}

export interface IUserService {
  createUser: (
    payload: IUserCreateRequestDto
  ) => Promise<IUserCreateResponseDto>;
  updateUser: (payload: IUserUpdateRequestDto) => Promise<void>;
}
