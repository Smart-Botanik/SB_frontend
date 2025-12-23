import { authTransport } from "../authTransport";

import type { IUserResponseDto, IUserUpdateRequestDto, TUserCreateRequestDto, ILoginForm } from "@/interfaces";

import { REGISTRATION_URL, EDIT_USER_URL, LOGIN_URL } from "@/core/urls";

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
