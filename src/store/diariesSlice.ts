import { createSlice, createAsyncThunk, createAction } from "@reduxjs/toolkit";


import type {
  ICreateNoteDto,
  IDeleteNoteDto,
  IDiariesStoreState,
  IExportDiaryDto,
  IUpdateNoteDto,
} from "@/interfaces";

import { ELoadingState } from "@/enums";
import { diariesService } from "@/services";

const initialState: IDiariesStoreState = {
  items: [],

  exportingDiary: {
    status: ELoadingState.IDLE,
  },
  deletingDiaryId: null,

  //   creatingNote: {
  //     status: ELoadingState.IDLE,
  //   },
  //   updatingNote: {
  //     status: ELoadingState.IDLE,
  //   },
  //   deletingNote: {
  //     status: ELoadingState.IDLE,
  //   },
};

// export const fetchUserPlants = createAsyncThunk(
//   "plants/readPlants",
//   async (userId: string, thunkApi) => {
//     try {
//       return await plantsService.readPlants();
//     } catch (e) {}
//   }
// );

// export const readPlant = createAsyncThunk(
//   "plant/readPlant",
//   async ({ plantId }: IReadPlantDto) => {
//     try {
//       return await plantsService.readPlant(plantId);
//     } catch (e) {}
//   }
// );

// export const createPlant = createAsyncThunk(
//   "plants/createPlant",
//   async (createPlantForm: ICreatePlantForm) => {
//     const plant = await plantsService.createPlant(createPlantForm);

//     window.location.href = buildUpPlantPageUrl(plant.id);

//     return plant;
//   }
// );

// export const updatePlant = createAsyncThunk(
//   "plants/updatePlant",
//   async ({ plant }: IUpdatePlantDto) => {
//     try {
//       const updated = await plantsService.updatePlant(plant);
//       const urlToRedirect = buildUpPlantPageUrl(updated.id);

//       window.location.replace(urlToRedirect);

//       return updated;
//     } catch (e) {}
//   }
// );

// export const deletePlant = createAsyncThunk(
//   "plants/deletePlant",
//   async ({ plantId }: IDeletePlantDto) => {
//     try {
//       await plantsService.deletePlant(plantId);

//       window.location.href = PLANTS_URL;

//       return plantId;
//     } catch (e) {}
//   }
// );

export const exportPlant = createAsyncThunk(
  "plants/exportPlant",
  async ({ plantId }: IExportDiaryDto) => {
    try {
      // await plantsService.exportPlant(plantId);
    } catch (e) {}
  }
);

export const addNote = createAsyncThunk(
  "plants/addNote",
  async ({ plantId, noteForm }: ICreateNoteDto) => {
    try {
      // const createdNote = await diariesService.createNote(plantId, noteForm);
      // const noteUrl = buildUpNoteUrl(plantId, createdNote.id);
      // window.location.href = noteUrl;
      // return { plantId, createdNote };
    } catch (e) {}
  }
);

export const updateNote = createAsyncThunk(
  "plants/updateNote",
  async ({ plantId, noteData }: IUpdateNoteDto) => {
    // try {
    //   const updated = await plantsService.updateNote(plantId, noteData);
    //   const noteUrl = buildUpNoteUrl(plantId, noteData.id);
    //   window.location.href = noteUrl;
    //   return { plantId, noteData: updated } as IUpdateNoteDto;
    // } catch (e) {
    //   throw e;
    // }
  }
);

export const deleteNote = createAsyncThunk(
  "plants/deleteNote",
  async ({ plantId, noteId }: IDeleteNoteDto) => {
    try {
      // return await plantsService.deleteNote(plantId, noteId);
    } catch (e) {}
  }
);

export const resetDeletingDiaryIdAction = createAction(
  "plants/resetDeletingPlantId"
);
export const setDeletingDiaryIdAction = createAction<string | null>(
  "plants/setDeletingPlantId"
);

export const diariesSlice = createSlice({
  name: "diaries",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(resetDeletingDiaryIdAction, (state) => {
        state.deletingDiaryId = null;
      })
      .addCase(setDeletingDiaryIdAction, (state, action) => {
        state.deletingDiaryId = action.payload;
      })
      // .addCase(fetchUserPlants.pending, (state, action) => {
      //   state.loadingPlants.status = ELoadingState.PENDING;
      // })
      // .addCase(fetchUserPlants.fulfilled, (state, action) => {
      //   state.loadingPlants.status = ELoadingState.SUCCEEDED;

      //   if (action.payload) {
      //     state.items = action.payload;
      //   }
      // })

      // .addCase(readPlant.pending, (state) => {
      //   state.loadingPlant.status = ELoadingState.PENDING;
      // })
      // .addCase(readPlant.fulfilled, (state, action) => {
      //   state.loadingPlant.status = ELoadingState.SUCCEEDED;
      //   const isExisted = state.items.find(
      //     (plant) => plant.id === action.payload?.id
      //   );

      //   if (isExisted) {
      //     const plants = state.items.map((plant) =>
      //       plant.id === action.payload?.id ? action.payload : plant
      //     );

      //     state.items = plants;
      //   }
      //   action.payload && state.items.push(action.payload);
      // })
      // .addCase(readPlant.rejected, (state) => {
      //   state.loadingPlant.status = ELoadingState.FAILED;
      // })

      // .addCase(createPlant.pending, (state) => {
      //   state.creatingPlant.status = ELoadingState.PENDING;
      // })
      // .addCase(createPlant.fulfilled, (state, action) => {
      //   state.creatingPlant.status = ELoadingState.SUCCEEDED;

      //   action.payload && state.items.push(action.payload);
      // })
      // .addCase(createPlant.rejected, (state) => {
      //   state.creatingPlant.status = ELoadingState.FAILED;
      // })

      // .addCase(updatePlant.pending, (state, action) => {
      //   state.updatingPlant.status = ELoadingState.PENDING;
      // })
      // .addCase(updatePlant.fulfilled, (state, action) => {
      //   state.updatingPlant.status = ELoadingState.SUCCEEDED;
      // })

      // .addCase(deletePlant.pending, (state, action) => {
      //   state.deletingPlant.status = ELoadingState.PENDING;
      // })
      // .addCase(deletePlant.fulfilled, (state, action) => {
      //   state.items = state.items.filter(
      //     (plant) => plant.id !== action.payload
      //   );
      //   state.deletingPlantId = null;
      //   state.deletingPlant.status = ELoadingState.SUCCEEDED;
      // })

      .addCase(exportPlant.pending, (state, action) => {
        state.exportingDiary.status = ELoadingState.PENDING;
      })
      .addCase(exportPlant.fulfilled, (state, action) => {
        state.exportingDiary.status = ELoadingState.SUCCEEDED;
      });

    //   .addCase(addNote.pending, (state, action) => {
    //     state.creatingNote.status = ELoadingState.PENDING;
    //   })
    // .addCase(addNote.fulfilled, (state, action) => {
    //   const plantId = action.payload?.plantId;
    //   state.creatingNote.status = ELoadingState.SUCCEEDED;

    //   if (plantId) {
    //     const createdNote = action.payload?.createdNote;
    //     const editablePlant = state.items.find(
    //       (plant) => plant.id === plantId
    //     );

    //     createdNote && editablePlant?.notes.push(createdNote);
    //   }
    // })

    //   .addCase(updateNote.pending, (state, action) => {
    //     state.updatingNote.status = ELoadingState.PENDING;
    //   })
    // .addCase(updateNote.fulfilled, (state, action) => {
    //   state.updatingNote.status = ELoadingState.SUCCEEDED;
    //   const plantId = action.payload?.plantId;
    //   const plant = state.items.find((plant) => plant.id === plantId);

    //   const notes =
    //     plant?.notes.map((note) =>
    //       note.id === action.payload?.noteData.id
    //         ? action.payload.noteData
    //         : note
    //     ) || [];

    //   if (plant?.notes) {
    //     plant.notes = notes;
    //   }
    // })
    //   .addCase(updateNote.rejected, (state) => {
    //     state.updatingNote.status = ELoadingState.FAILED;
    //   })

    //   .addCase(deleteNote.pending, (state, action) => {
    //     state.creatingNote.status = ELoadingState.PENDING;
    //   })
    //   .addCase(deleteNote.fulfilled, (state, action) => {
    //     state.creatingNote.status = ELoadingState.SUCCEEDED;
    //   });
  },
});
