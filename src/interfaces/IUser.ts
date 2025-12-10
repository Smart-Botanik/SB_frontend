interface IUserData {
  email: string;
  username: string;
}

export interface ILoggedUser extends IUserData {
  id: string;
  avatarSrc?: string;
  createdAt: string;
}

export interface IRegistrationForm extends IUserData {
  password: string;
  repeatedPassword: string;
}

export interface ILoginForm {
  identifier: string;
  password: string;
}

export interface IUserUpdateRequestDto extends IUserData {
  newPassword?: string;
  oldPassword?: string;
}

export interface IUserCreateRequestDto
  extends Pick<IRegistrationForm, "username" | "email" | "password"> {}

export interface IUserLoginRequestDto
  extends Pick<IRegistrationForm, "password"> {
  // email or username
  identifier: string;
}

export interface IUserResponseDto {
  jwt: string;
  user: {
    id: string;
    createdAt: string;
    email: string;
    username: string;
  };
}

// сущности другого порядка, в случае создания гровер борда или комментариев
// export interface IAuthor extends ILoggedUser {}
// export interface IGrower extends ILoggedUser {}

export interface IUserService {
  createUser: (payload: IUserCreateRequestDto) => Promise<IUserResponseDto>;
  updateUser: (payload: IUserUpdateRequestDto) => Promise<void>;

  login: (payload: IUserLoginRequestDto) => Promise<IUserResponseDto>;
}
