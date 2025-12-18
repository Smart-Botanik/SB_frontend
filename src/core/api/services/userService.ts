import { authTransport } from "../authTransport";

import type { IUserResponseDto, IUserService } from "@/interfaces";

import { REGISTRATION_URL, EDIT_USER_URL, LOGIN_URL } from "@/core/urls";

export const userService: IUserService = {
  createUser: payload => {
    return authTransport.post<IUserResponseDto>(REGISTRATION_URL, payload);
  },

  login(payload) {
    return authTransport.post<IUserResponseDto>(LOGIN_URL, payload);
  },

  updateUser: payload => {
    return authTransport.post(EDIT_USER_URL, payload);
  },
};
