import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { notesService } from "@/services";

import type {
  ICreateNoteDto,
  INote,
  IProductPreview,
  IReadProductsDto,
} from "@/interfaces";

const PAGE_OFFSET = 30;

export const notesApi = createApi({
  reducerPath: "notesApi",
  baseQuery: fetchBaseQuery(),
  tagTypes: ["Notes"],
  endpoints: (build) => ({
    createNote: build.mutation<INote, ICreateNoteDto>({
      queryFn: ({ diaryId, noteForm }) => {
        return notesService
          .createNote(diaryId, noteForm)
          .then((data) => ({ data }))
          .catch((error) => ({ error }));
      },
      // providesTags: (result, error) => {
      //   console.log(result);
      //   return [
      //   { type: "Notes", id: productId },
      // ],
      // }
    }),
  }),
});

export const { useCreateNoteMutation } = notesApi;
