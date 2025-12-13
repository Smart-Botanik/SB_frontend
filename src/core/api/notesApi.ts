import { omit } from "lodash";

import { ENutrientUnit } from "../enums";
import { cleanUpObject } from "../utils";

import { api } from "./api";
import {
  CREATE_NOTE_MUTATION,
  DELETE_NOTE_MUTATION,
  READ_NOTES_QUERY,
  UPDATE_NOTE_MUTATION,
} from "./graphqlQueries";

import type {
  IBrandDto,
  ICreateNoteRequestDto,
  IDeleteNoteDto,
  IGetNotesRequestDto,
  IGetNotesResponse,
  INote,
  INoteDto,
  INoteForm,
  INutrientItem,
  INutrientItemDto,
  IProduct,
  IProductDto,
  ISolution,
  IUpdateNoteRequestDto,
  IWateringItem,
  IWateringItemDto,
  TCreateNoteResponseDto,
  TGetNotesResponseDto,
} from "@/interfaces";

const mapBrandDtoToBrand = (brandDto: IBrandDto) => ({
  ...omit(brandDto, "documentId"),
  id: brandDto.documentId,
});

const mapProductDtoToProduct = (productDto: IProductDto): IProduct => ({
  ...omit(productDto, "documentId"),
  id: productDto.documentId,
  brand: mapBrandDtoToBrand(productDto.brand),
});

const mapNutrientDtoToNutrient = ({ product, ...nutrientDto }: INutrientItemDto): INutrientItem => {
  return {
    ...omit(nutrientDto, ["nutrient_amount"]),
    amount: nutrientDto.nutrient_amount,
    product: product ? mapProductDtoToProduct(product) : null,
  };
};

const mapWateringDtoToWatering = (wateringDto: IWateringItemDto): IWateringItem => {
  return {
    ...omit(wateringDto, "nutrients"),
    nutrients: wateringDto.nutrients.map(mapNutrientDtoToNutrient),
  };
};

const mapNoteDtoToNote = (noteDto: INoteDto): INote => ({
  ...omit(noteDto, ["documentId", "diary", "watering"]),
  id: noteDto.documentId,
  diary: {
    ...omit(noteDto.diary, "documentId"),
    id: noteDto.diary.documentId,
  },
  watering: noteDto.watering.map(mapWateringDtoToWatering),
});

const mapSolutionToRequest = (solution = {} as ISolution): ISolution => {
  const { ph, tds, volume } = solution;

  return {
    ...(ph && { ph: { ...ph, value: +ph.value } }),
    ...(tds && { tds: { ...tds, value: +tds.value } }),
    ...(volume && { volume: { ...volume, value: +volume.value } }),
  };
};

const mapFormToDto = (diaryId: string, noteForm: INoteForm) =>
  cleanUpObject({
    ...noteForm,
    watering: noteForm.watering?.map(watering => ({
      drainage: mapSolutionToRequest(watering.drainage),
      solution: mapSolutionToRequest(watering.solution),
      nutrients:
        watering.nutrients?.map(nutrient => ({
          nutrient_amount: nutrient.amount
            ? {
                value: +nutrient.amount,
                unit: ENutrientUnit.MLL,
              }
            : null,
          product: nutrient.id,
        })) || [],
    })),
    temperature: noteForm.temperature && {
      ...noteForm.temperature,
      value: +noteForm.temperature.value,
    },
    dayOrder: noteForm.dayOrder && +noteForm.dayOrder,
    weekOrder: noteForm.weekOrder && +noteForm.weekOrder,
    height: noteForm.height && +noteForm.height,
    humidity: noteForm.humidity && +noteForm.humidity,
    lightSchedule: noteForm.lightSchedule && +noteForm.lightSchedule,
    diary: diaryId,
    tags: noteForm.tags && noteForm.tags.map(tag => tag.id),
  });

export const notesApi = api.injectEndpoints({
  endpoints: build => ({
    createNote: build.mutation<INote, ICreateNoteRequestDto>({
      query: ({ diaryId, noteForm }) => {
        console.log("mapFormToDto(diaryId, noteForm)", noteForm, mapFormToDto(diaryId, noteForm));
        return {
          url: "",
          method: "POST",
          body: {
            query: CREATE_NOTE_MUTATION,
            variables: {
              data: {
                ...mapFormToDto(diaryId, noteForm),
              },
            },
          },
        };
      },
      invalidatesTags: [{ type: "Note", id: "LIST" }],
      transformResponse: (response: TCreateNoteResponseDto): INote => {
        return mapNoteDtoToNote(response.data.createNote);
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
            sort: ["createdAt:desc"],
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
        const notes = response.data.notes_connection.nodes.map(mapNoteDtoToNote);
        const pagination = response.data.notes_connection.pageInfo;

        return {
          notes,
          pagination,
        };
      },
      providesTags: result =>
        result
          ? [
              { type: "Note" as const, id: "LIST" },
              ...result.notes.map(note => ({ type: "Note" as const, id: note.id })),
            ]
          : [{ type: "Note" as const, id: "LIST" }],
    }),
    updateNote: build.mutation<INote, IUpdateNoteRequestDto>({
      query: ({ diaryId, noteId, noteForm }) => ({
        url: "",
        method: "POST",
        body: {
          query: UPDATE_NOTE_MUTATION,
          variables: {
            documentId: noteId,
            data: mapFormToDto(diaryId, noteForm),
          },
        },
      }),
      invalidatesTags: (_result, _error, { noteId }) => {
        console.log("invalidatesTags - noteId", noteId);
        return [
          { type: "Note", id: "LIST" },
          { type: "Note", id: noteId },
        ];
      },
    }),
    deleteNote: build.mutation<void, IDeleteNoteDto>({
      query: ({ noteId }) => ({
        url: "",
        method: "POST",
        body: {
          query: DELETE_NOTE_MUTATION,
          variables: {
            documentId: noteId,
          },
        },
      }),
      invalidatesTags: [{ type: "Note", id: "LIST" }],
    }),
  }),
});

export const {
  useCreateNoteMutation,
  useReadNotesQuery,
  useUpdateNoteMutation,
  useDeleteNoteMutation,
} = notesApi;
