import { omit } from "lodash";

import { api } from "./api";
import { CREATE_NOTE_MUTATION, READ_NOTES_QUERY } from "./graphqlQueries";

import type {
  INotePreviewTransformed,
  ICreateNoteResponseDto,
  ICreateNoteRequestDto,
  IGetNotesRequestDto,
  IGetNotesResponseDto,
  IGraphQLPaginationArg,
} from "@/interfaces";

export const notesApi = api.injectEndpoints({
  endpoints: build => ({
    createNote: build.mutation<ICreateNoteResponseDto, ICreateNoteRequestDto>({
      query: ({ diaryId, noteForm }) => ({
        url: "",
        method: "POST",
        body: {
          query: CREATE_NOTE_MUTATION,
          variables: {
            data: {
              ...noteForm,
              diary: {
                documentId: diaryId,
              },
            },
          },
        },
      }),
    }),
    readNotes: build.query<INotePreviewTransformed[], IGetNotesRequestDto>({
      query: ({ diaryId, pagination }) => ({
        url: "",
        method: "POST",
        body: {
          query: READ_NOTES_QUERY,
          variables: {
            diaryId,
            pagination,
          },
        },
      }),
      transformResponse: (response: IGetNotesResponseDto): INotePreviewTransformed[] => {
        return response.data.notes.data.map(({ diary, ...note }) => ({
          ...omit(note, "documentId"),
          id: note.documentId,
          diary: {
            id: diary.documentId,
          },
        }));
      },
    }),
  }),
});

export const { useCreateNoteMutation, useReadNotesQuery } = notesApi;
