import { api } from "./api";
import { UPDATE_USER_MUTATION } from "./queries/user";

import type {
  IUserUpdateRequestDto,
  TUserUpdateResponseDto,
  ILoginForm,
  IUserResponseDto,
  ILoggedUser,
  TUserCreateRequestDto,
} from "@/interfaces";

import { authTransport } from "./authTransport";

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
      queryFn: async input => {
        try {
          const data = await authTransport.post<IUserResponseDto, ILoginForm>("/auth/login", input);
          return { data };
        } catch (error) {
          return { error } as any;
        }
      },
    }),
    register: builder.mutation<IUserResponseDto, TUserCreateRequestDto>({
      queryFn: async input => {
        try {
          const data = await authTransport.post<IUserResponseDto, TUserCreateRequestDto>(
            "/auth/register",
            input
          );
          return { data };
        } catch (error) {
          return { error } as any;
        }
      },
    }),
    getCurrentUser: builder.query<ILoggedUser, void>({
      queryFn: async () => {
        try {
          const data = await authTransport.get<ILoggedUser>("/auth/me");
          return { data };
        } catch (error) {
          return { error } as any;
        }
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
