import { cast, flow, getRoot, types } from "mobx-state-tree";
import type { Instance, SnapshotIn } from "mobx-state-tree";

import { persistUser } from "./authPersist";

import type {
  ILoginForm,
  ILoggedUser,
  IUserUpdateRequestDto,
  TUserCreateRequestDto,
} from "@/interfaces";

import { authTransport } from "@/core/api/authTransport";
import { UPDATE_USER_MUTATION } from "@/core/api/queries/user";
import { ELoadingState } from "@/core/enums";

const LoadingStatusModel = types.model("AuthLoadingStatus", {
  status: types.optional(
    types.enumeration("AuthLoadingStatusValue", [
      ELoadingState.IDLE,
      ELoadingState.PENDING,
      ELoadingState.SUCCEEDED,
      ELoadingState.FAILED,
    ]),
    ELoadingState.IDLE,
  ),
  errorMessage: types.maybeNull(types.string),
});

const LoggedUserModel = types.model("LoggedUser", {
  id: types.identifier,
  username: types.string,
  email: types.string,
  avatar: types.maybeNull(
    types.model({
      url: types.string,
    }),
  ),
});

type TUpdateUserMutation = { updateUser: ILoggedUser };

type TGraphqlQueryRoot = {
  query: (query: string, variables?: Record<string, unknown>) => Promise<unknown>;
};

function toLoggedUserSnapshot(user: ILoggedUser): SnapshotIn<typeof LoggedUserModel> {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    avatar: user.avatar?.url ? { url: user.avatar.url } : null,
  };
}

export const AuthStore = types
  .model("AuthStore", {
    userData: types.maybeNull(LoggedUserModel),
    logging: types.optional(LoadingStatusModel, {}),
    creating: types.optional(LoadingStatusModel, {}),
    editing: types.optional(LoadingStatusModel, {}),
    isHydrating: types.optional(types.boolean, false),
  })
  .views(self => ({
    get isLoggedIn() {
      return Boolean(self.userData?.id);
    },
  }))
  .actions(self => {
    const setLoading = (
      slice: "logging" | "creating" | "editing",
      status: ELoadingState,
      errorMessage: string | null = null,
    ) => {
      self[slice].status = status;
      self[slice].errorMessage = errorMessage;
    };

    const applyUser = (user: ILoggedUser | null) => {
      self.userData = user ? cast(toLoggedUserSnapshot(user)) : null;
      persistUser(user);
    };

    return {
      setUser(user: ILoggedUser | null) {
        applyUser(user);
      },

      clearUser() {
        applyUser(null);
        setLoading("logging", ELoadingState.IDLE);
        setLoading("creating", ELoadingState.IDLE);
        setLoading("editing", ELoadingState.IDLE);
      },

      fetchCurrentUser: flow(function* fetchCurrentUser() {
        self.isHydrating = true;
        try {
          const user: ILoggedUser = yield authTransport.get<ILoggedUser>("/auth/me");
          applyUser(user);
        } catch {
          authTransport.setTokens(null);
          applyUser(null);
        } finally {
          self.isHydrating = false;
        }
      }),

      ensureSession: flow(function* ensureSession() {
        const tokens = authTransport.getToken();
        if (!tokens.accessToken) {
          authTransport.setTokens(null);
          applyUser(null);
          return;
        }

        self.isHydrating = true;
        try {
          const user: ILoggedUser = yield authTransport.get<ILoggedUser>("/auth/me");
          applyUser(user);
        } catch {
          authTransport.setTokens(null);
          applyUser(null);
        } finally {
          self.isHydrating = false;
        }
      }),

      login: flow(function* login(input: ILoginForm) {
        setLoading("logging", ELoadingState.PENDING, null);

        try {
          const data = yield authTransport.post<{ jwt: string; user: ILoggedUser }, ILoginForm>(
            "/auth/login",
            input,
          );

          authTransport.setTokens({ accessToken: data.jwt || "", refreshToken: "" });
          applyUser(data.user);
          setLoading("logging", ELoadingState.SUCCEEDED);
        } catch (error) {
          const message = error instanceof Error ? error.message : "Ошибка входа";
          setLoading("logging", ELoadingState.FAILED, message);
          throw error;
        }
      }),

      register: flow(function* register(input: TUserCreateRequestDto) {
        setLoading("creating", ELoadingState.PENDING, null);

        try {
          const data = yield authTransport.post<{ jwt: string; user: ILoggedUser }, TUserCreateRequestDto>(
            "/auth/register",
            input,
          );

          authTransport.setTokens({ accessToken: data.jwt || "", refreshToken: "" });
          applyUser(data.user);
          setLoading("creating", ELoadingState.IDLE);
        } catch (error) {
          const status =
            error &&
            typeof error === "object" &&
            "status" in error &&
            typeof (error as { status?: number }).status === "number"
              ? (error as { status: number }).status
              : undefined;

          const message =
            status === 409 ? "Пользователь уже существует в системе" : "Ошибка регистрации";
          setLoading("creating", ELoadingState.IDLE, message);
          throw error;
        }
      }),

      updateUser: flow(function* updateUser(input: IUserUpdateRequestDto) {
        setLoading("editing", ELoadingState.PENDING, null);

        try {
          const root = getRoot(self) as TGraphqlQueryRoot;
          const result = (yield root.query(UPDATE_USER_MUTATION, { data: input })) as TUpdateUserMutation;
          applyUser(result.updateUser);
          setLoading("editing", ELoadingState.SUCCEEDED);
          return result.updateUser;
        } catch (error) {
          const message = error instanceof Error ? error.message : "Ошибка сохранения профиля";
          setLoading("editing", ELoadingState.FAILED, message);
          throw error;
        }
      }),
    };
  });

export type TAuthStore = Instance<typeof AuthStore>;
