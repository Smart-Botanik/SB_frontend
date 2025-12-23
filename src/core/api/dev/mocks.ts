import type { ILoggedUser, ITokens } from "@/interfaces";

export const loggedUserMock: ILoggedUser = {
  id: "user-id-1",
  username: "AlovingUser",
  email: "user@mail.ru",
};

export const tokensMock: ITokens = {
  accessToken: "accessToken_#token",
  refreshToken: "refreshToken_#token",
};
