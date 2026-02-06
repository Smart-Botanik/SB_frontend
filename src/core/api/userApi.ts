import { api } from "./api";
import {
  UPDATE_USER_MUTATION,
  LOGIN_MUTATION,
  REGISTER_MUTATION,
  GET_CURRENT_USER_QUERY,
} from "./graphqlQueries";

import type {
  IUserUpdateRequestDto,
  TUserRegisterResponseDto,
  TUserLoginResponseDto,
  TGetCurrentUserResponseDto,
  TUserUpdateResponseDto,
  ILoginForm,
  IRegistrationForm,
  IUserResponseDto,
  ILoggedUser,
  TUserCreateRequestDto,
} from "@/interfaces";

export const userApi = api.injectEndpoints({
  endpoints: builder => ({
    updateUser: builder.mutation<TUserUpdateResponseDto, IUserUpdateRequestDto>({
      query: data => ({
        url: "",
        method: "POST",
        body: { query: UPDATE_USER_MUTATION, variables: { data } },
      }),
    }),
    login: builder.mutation<IUserResponseDto, ILoginForm>({
      query: input => ({
        url: "",
        method: "POST",
        body: { query: LOGIN_MUTATION, variables: { input } },
      }),
      transformResponse: (response: TUserLoginResponseDto) => {
        return response.data.login;
      },
    }),
    register: builder.mutation<IUserResponseDto, TUserCreateRequestDto>({
      query: input => ({
        url: "",
        method: "POST",
        body: { query: REGISTER_MUTATION, variables: { input } },
      }),
      transformResponse: (response: TUserRegisterResponseDto) => {
        return response.data.register;
      },
    }),
    getCurrentUser: builder.query<ILoggedUser, void>({
      query: () => ({
        url: "",
        method: "POST",
        body: { query: GET_CURRENT_USER_QUERY },
      }),
      transformResponse: (response: TGetCurrentUserResponseDto) => {
        return response.data.me;
      },
    }),
  }),
});

export const {
  useUpdateUserMutation,
  useLoginMutation,
  useRegisterMutation,
  useGetCurrentUserQuery,
  useLazyGetCurrentUserQuery,
} = userApi;
