import { omit } from "lodash";

import { api } from "./api";
import { CREATE_NOTE_MUTATION, READ_NOTES_QUERY } from "./graphqlQueries";

import type {
  ICreateNoteRequestDto,
  INote,
  ICreateNoteResponseDto,
  IGetNotesRequestDto,
  TGetNotesResponseDto,
  IGetNotesResponse,
} from "@/interfaces";

export const notesApi = api.injectEndpoints({
  endpoints: build => ({
    createNote: build.mutation<INote, ICreateNoteRequestDto>({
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
      transformResponse: (response: ICreateNoteResponseDto): INote => {
        return {
          ...omit(response.createNote, "documentId"),
          id: response.createNote.documentId,
          diary: {
            ...omit(response.createNote.diary, "documentId"),
            id: response.createNote.diary.documentId,
          },
        };
      },
    }),
    readNotes: build.query<IGetNotesResponse, IGetNotesRequestDto>({
      query: ({ diaryId, pagination }) => ({
        url: "",
        method: "POST",
        body: {
          query: READ_NOTES_QUERY,
          variables: {
            pagination,
            filters: {
              diary: {
                documentId: {
                  eq: diaryId,
                },
              },
            },
          },
        },
      }),
      transformResponse: (response: TGetNotesResponseDto): IGetNotesResponse => {
        const notes = response.data.notes_connection.nodes.map(note => ({
          ...omit(note, "documentId"),
          id: note.documentId,
          diary: {
            ...omit(note.diary, "documentId"),
            id: note.diary.documentId,
          },
        }));
        const pagination = response.data.notes_connection.pageInfo;

        return {
          notes,
          pagination,
        };
      },
    }),
  }),
});

export const { useCreateNoteMutation, useReadNotesQuery } = notesApi;
