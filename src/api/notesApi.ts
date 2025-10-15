import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import type {
  ICreateNoteDto,
  INote,
  IProductPreview,
  IReadNotesDto,
  IReadProductsDto,
} from "@/interfaces";

import { notesService } from "@/services";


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
    }),
    readNotes: build.query<INote[], IReadNotesDto>({
      queryFn: ({ diaryId, pagination }) => {
        return notesService
          .readNotes(diaryId, pagination)
          .then((data) => ({ data }))
          .catch((error) => ({ error }));
      },
      providesTags: (result) => {
        return result
          ? [
              ...result.map(({ id }) => ({ type: "Notes", id } as const)),
              { type: "Notes", id: "LIST" },
            ]
          : [{ type: "Notes", id: "LIST" }];
      },
    }),
  }),
});

export const { useCreateNoteMutation, useReadNotesQuery } = notesApi;
