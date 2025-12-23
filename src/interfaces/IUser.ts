import type { IGraphQLResponse } from "./IApi";

interface IUserData {
  email: string;
  username: string;
  avatar?: {
    url: string;
  };
}

export interface ILoggedUser extends IUserData {
  id: string;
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

export type TUserCreateRequestDto = Pick<IRegistrationForm, "username" | "email" | "password">;

export interface IUserResponseDto {
  jwt: string;
  user: {
    id: string;
    createdAt: string;
    email: string;
    username: string;
  };
}

export type TUserLoginResponseDto = IGraphQLResponse<IUserResponseDto, "login">;
export type TUserRegisterResponseDto = IGraphQLResponse<IUserResponseDto, "register">;
export type TGetCurrentUserResponseDto = IGraphQLResponse<ILoggedUser, "me">;
export type TUserUpdateResponseDto = IGraphQLResponse<ILoggedUser, "updateUser">;

// сущности другого порядка, в случае создания гровер борда или комментариев
// export interface IAuthor extends ILoggedUser {}
// export interface IGrower extends ILoggedUser {}

// export interface IUserService {
//   createUser: (payload: IUserCreateRequestDto) => Promise<IUserResponseDto>;
//   updateUser: (payload: IUserUpdateRequestDto) => Promise<void>;

//   login: (payload: IUserLoginRequestDto) => Promise<IUserResponseDto>;
// }
