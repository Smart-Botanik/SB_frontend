import { useCallback } from "react";

import { useAppSelector, useDispatch } from "../store";

import type { IUserUpdateRequestDto } from "@/interfaces";

import { useUpdateUserMutation } from "@/core/api/userApi";
import { ELoadingState } from "@/core/enums";
// import { setUser, setEditing } from "@/core/store";

export const useUserEdit = () => {
  const dispatch = useDispatch();

  const userData = useAppSelector(state => state.user.userData);
  const editingStatus = useAppSelector(state => state.user.editing.status);
  const editingError = useAppSelector(state => state.user.editing.errorMessage);

  const [updateUser] = useUpdateUserMutation();

  const onSubmit = useCallback(
    async (payload: IUserUpdateRequestDto) => {
      // const updateData: IUserUpdateRequestDto = {
      //   username: payload.username,
      //   email: payload.email,
      //   oldPassword: payload.oldPassword || undefined,
      //   newPassword: payload.newPassword || undefined,
      // };
      // try {
      //   dispatch(setEditing({ status: ELoadingState.PENDING, errorMessage: null }));
      //   const res = await updateUser(updateData).unwrap();
      //   const updatedUser = res?.data?.updateUser || res?.updateUser || res?.data || res;
      //   dispatch(setUser(updatedUser));
      //   dispatch(setEditing({ status: ELoadingState.SUCCEEDED, errorMessage: null }));
      // } catch (e: any) {
      //   const message = e?.data?.message || e?.message || String(e);
      //   dispatch(setEditing({ status: ELoadingState.FAILED, errorMessage: message }));
      //   throw e;
      // }
    },
    [dispatch, updateUser]
  );

  const isEditing = editingStatus === ELoadingState.PENDING;

  return {
    userData,
    editingStatus,
    editingError,
    isEditing,
    onSubmit,
  };
};
