import { authTransport } from "../authTransport";

import type {
  IUserResponseDto,
  IUserUpdateRequestDto,
  TUserCreateRequestDto,
  ILoginForm,
} from "@/interfaces";

const REGISTRATION_URL = "/auth/register";
const LOGIN_URL = "/auth/login";
const EDIT_USER_URL = "/api/users/me";

export const userService = {
  createUser: (payload: TUserCreateRequestDto) => {
    return authTransport.post<IUserResponseDto>(REGISTRATION_URL, payload);
  },

  login: (payload: ILoginForm) => {
    return authTransport.post<IUserResponseDto>(LOGIN_URL, payload);
  },

  updateUser: (payload: IUserUpdateRequestDto) => {
    return authTransport.post(EDIT_USER_URL, payload);
  },
};
