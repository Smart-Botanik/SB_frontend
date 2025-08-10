import type { ILoggedUser, ITokens, IPlant } from "@/interfaces";

export const loggedUserMock: ILoggedUser = {
  id: "user-id-1",
  username: "AlovingUser",
  email: "user@mail.ru",
  createdAt: "2025-07-12",
};

export const tokensMock: ITokens = {
  accessToken: "accessToken_#token",
  refreshToken: "refreshToken_#token",
};
