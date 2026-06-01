import { useCallback } from "react";

import type { ILoggedUser, IUserUpdateRequestDto } from "@/interfaces";

import { ELoadingState } from "@/core/enums";
import { useRootMstStore } from "@/core/store-mst/provider";

/** Wrap consumer in `observer()` for reactive profile state. */
export const useUserEdit = () => {
  const store = useRootMstStore();
  const auth = store.auth;

  const userData: ILoggedUser | null = auth.userData
    ? {
        id: auth.userData.id,
        username: auth.userData.username,
        email: auth.userData.email,
        avatar: auth.userData.avatar?.url ? { url: auth.userData.avatar.url } : undefined,
      }
    : null;

  const onSubmit = useCallback(
    async (payload: IUserUpdateRequestDto) => {
      await auth.updateUser(payload);
    },
    [auth],
  );

  return {
    userData,
    editingStatus: auth.editing.status,
    editingError: auth.editing.errorMessage,
    isEditing: auth.editing.status === ELoadingState.PENDING,
    onSubmit,
  };
};
