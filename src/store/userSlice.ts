import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { omit } from "lodash";

import { userService } from "@/services";

import type {
  IAxiosError,
  IUserStoreState,
  IUserUpdateRequestDto,
  ILoginForm,
  IRegistrationForm,
  IPublicUserData,
} from "@/interfaces";

import { ELoadingState } from "@/enums";

const initialState: IUserStoreState = {
  userData: null,

  editing: {
    status: ELoadingState.IDLE,
    errorMessage: null,
  },
  creating: {
    status: ELoadingState.IDLE,
    errorMessage: null,
  },
  logging: {
    status: ELoadingState.IDLE,
    errorMessage: null,
  },
};

export const userLogin = createAsyncThunk(
  "user/login",
  async (loginPayload: ILoginForm, thunkApi) => {
    try {
      // const tokens = await authTransport.login(loginPayload);
      // authTransport.setTokens(tokens);
      // const user = await authTransport.userByToken();
      // return user;
    } catch (e) {
      const error = e as IAxiosError;
      const message = error.response?.data.message || "";

      if (error.response?.data.statusCode !== 500) {
        throw message;
      }
    }
  }
);

export const userRegistration = createAsyncThunk(
  "user/registration",
  async ({ repeatedPassword, ...createUserPayload }: IRegistrationForm) => {
    try {
      const {
        user: { id, createdAt, email, username },
      } = await userService.createUser(createUserPayload);

      return { id, createdAt, email, username };
    } catch (e) {
      const error = e as IAxiosError;
      const message = error.response?.data.message || "";

      throw message;
    }
  }
);

export const editUser = createAsyncThunk(
  "user/edit",
  async (updateUserDto: IUserUpdateRequestDto) => {
    await userService.updateUser(updateUserDto);
    const userData = omit(updateUserDto, ["oldPassword", "newPassword"]);

    // initialState.user = userData;

    return userData;
  }
);

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (
      state: IUserStoreState,
      action: PayloadAction<IPublicUserData>
    ) => {
      state.userData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(userLogin.pending, (state, payload) => {
        state.logging.status = ELoadingState.PENDING;
      })
      .addCase(userLogin.fulfilled, (state, action) => {
        state.logging.status = ELoadingState.SUCCEEDED;
        // state.userData = action.payload;
      })
      .addCase(userLogin.rejected, (state, action) => {
        state.logging.status = ELoadingState.FAILED;
        state.logging.errorMessage = action.error.message;
      })

      .addCase(userRegistration.pending, (state, action) => {
        state.creating.status = ELoadingState.PENDING;
      })
      .addCase(userRegistration.fulfilled, (state, action) => {
        state.creating.status = ELoadingState.SUCCEEDED;

        state.userData = action.payload;
      })
      .addCase(userRegistration.rejected, (state, action) => {
        state.creating.status = ELoadingState.FAILED;
        state.creating.errorMessage = action.error.message as string;
      })

      .addCase(editUser.pending, (state, payload) => {
        state.editing.status = ELoadingState.PENDING;
      })
      .addCase(editUser.fulfilled, (state, payload) => {
        state.editing.status = ELoadingState.SUCCEEDED;
      });
  },
});
