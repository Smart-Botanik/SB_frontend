import { authTransport } from "../authTransport";
import { REGISTRATION_URL, EDIT_USER_URL } from "@/urls";

import type { IUserCreateResponseDto, IUserService } from "@/interfaces";

export const userService: IUserService = {
  createUser: (payload) => {
    return authTransport
      .post<IUserCreateResponseDto>(REGISTRATION_URL, payload)
      .then((res) => {
        authTransport.setTokens({
          accessToken: res.jwt,
          refreshToken: "",
        });

        return res;
      });
  },

  updateUser: (payload) => {
    return authTransport.post(EDIT_USER_URL, payload);
  },
};
