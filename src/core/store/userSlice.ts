import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { omit } from "../utils";

import type {
  TIAxiosError,
  IUserStoreState,
  IUserUpdateRequestDto,
  ILoginForm,
  IRegistrationForm,
} from "@/interfaces";

import { authTransport } from "@/core/api";
// import { userService } from "@/core/api";
import { ELoadingState } from "@/core/enums";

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

// export const userLogin = createAsyncThunk("user/login", async (loginPayload: ILoginForm) => {
//   try {
//     const { jwt, user } = await userService.login(loginPayload);

//     authTransport.setTokens({
//       accessToken: jwt,
//       refreshToken: "",
//     });

//     return user;
//   } catch (e) {
//     const error = e as TIAxiosError;
//     const message = error.response?.data.message || "";

//     if (error.response?.data.statusCode !== 500) {
//       throw message;
//     }
//   }
// });

// export const { clearUser, setUser, setEditing } = userSlice.actions;

// export default userSlice.reducer;

// export const userByToken = createAsyncThunk("user/userByToken", async () => {
//   const user = authTransport.userByToken();

//   return user;
// });

// export const userRegistration = createAsyncThunk(
//   "user/registration",
//   async ({ repeatedPassword, ...createUserPayload }: IRegistrationForm) => {
//     try {
//       const { user, jwt } = await userService.createUser(createUserPayload);

//       authTransport.setTokens({
//         accessToken: jwt,
//         refreshToken: "",
//       });

//       return user;
//     } catch (e) {
//       const error = e as TIAxiosError;
//       const message = error.response?.data.message || "";

//       throw message;
//     }
//   }
// );

// export const editUser = createAsyncThunk(
//   "user/edit",
//   async (updateUserDto: IUserUpdateRequestDto) => {
//     await userService.updateUser(updateUserDto);
//     const userData = omit(updateUserDto, ["oldPassword", "newPassword"]);

//     // initialState.user = userData;

//     return userData;
//   }
// );

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearUser: state => {
      state.userData = null;
    },

    // Set user data directly
    setUser: (state, action) => {
      state.userData = action.payload;
    },

    // Set editing state (status + optional errorMessage)
    setEditing: (state, action) => {
      state.editing = { ...state.editing, ...action.payload };
    },
  },
  extraReducers: builder => {
    builder;
    // .addCase(userLogin.pending, (state, payload) => {
    //   state.logging.status = ELoadingState.PENDING;
    // })
    // .addCase(userLogin.fulfilled, (state, action) => {
    //   state.logging.status = ELoadingState.SUCCEEDED;
    //   state.userData = action.payload;
    // })
    // .addCase(userLogin.rejected, (state, action) => {
    //   state.logging.status = ELoadingState.FAILED;
    //   state.logging.errorMessage = action.error.message;
    // })

    // .addCase(userByToken.pending, state => {
    //   state.logging.status = ELoadingState.PENDING;
    // })
    // .addCase(userByToken.fulfilled, (state, action) => {
    //   state.logging.status = ELoadingState.SUCCEEDED;

    //   state.userData = action.payload;
    // })
    // .addCase(userByToken.rejected, state => {
    //   state.logging.status = ELoadingState.FAILED;
    // })

    // .addCase(userRegistration.pending, state => {
    //   state.creating.status = ELoadingState.PENDING;
    // })
    // .addCase(userRegistration.fulfilled, (state, action) => {
    //   state.creating.status = ELoadingState.SUCCEEDED;

    //   state.userData = action.payload;
    // })
    // .addCase(userRegistration.rejected, (state, action) => {
    //   state.creating.status = ELoadingState.FAILED;
    //   state.creating.errorMessage = action.error.message as string;
    // })

    // .addCase(editUser.pending, (state, payload) => {
    //   state.editing.status = ELoadingState.PENDING;
    // })
    // .addCase(editUser.fulfilled, (state, action) => {
    //   state.editing.status = ELoadingState.SUCCEEDED;
    //   // Обновляем локальные пользовательские данные новыми значениями (shallow merge)
    //   if (action.payload) {
    //     state.userData = { ...state.userData, ...(action.payload as any) };
    //   }
    //   state.editing.errorMessage = null;
    // })
    // .addCase(editUser.rejected, (state, action) => {
    //   state.editing.status = ELoadingState.FAILED;
    //   state.editing.errorMessage = action.error?.message || null;
    // });
  },
});
