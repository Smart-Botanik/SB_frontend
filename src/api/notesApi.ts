import { omit } from "lodash";

import { api } from "./api";
import { CREATE_NOTE_MUTATION, READ_NOTES_QUERY } from "./graphqlQueries";

import type {
  IBrandDto,
  ICreateNoteRequestDto,
  ICreateNoteResponseDto,
  IGetNotesRequestDto,
  IGetNotesResponse,
  INote,
  INoteDto,
  INutrientItem,
  INutrientItemDto,
  IProductDto,
  IWateringItem,
  IWateringItemDto,
  TGetNotesResponseDto,
} from "@/interfaces";

const mapBrandDtoToBrand = (brandDto: IBrandDto) => ({
  ...omit(brandDto, "documentId"),
  id: brandDto.documentId,
});

const mapProductDtoToProduct = (productDto: IProductDto) => ({
  ...omit(productDto, ["documentId", "brand"]),
  id: productDto.documentId,
  brand: mapBrandDtoToBrand(productDto.brand),
});

const mapNutrientDtoToNutrient = (nutrientDto: INutrientItemDto): INutrientItem => ({
  ...omit(nutrientDto, ["nutrient_amount", "watering_amount", "product"]),
  nutrientAmout: nutrientDto.nutrient_amount,
  wateringAmount: nutrientDto.watering_amount,
  product: mapProductDtoToProduct(nutrientDto.product),
});

const mapWateringDtoToWatering = (wateringDto: IWateringItemDto): IWateringItem => ({
  ...omit(wateringDto, "nutrients"),
  nutrients: wateringDto.nutrients.map(mapNutrientDtoToNutrient),
});

const mapNoteDtoToNote = (noteDto: INoteDto): INote => ({
  ...omit(noteDto, ["documentId", "diary", "watering"]),
  id: noteDto.documentId,
  diary: {
    ...omit(noteDto.diary, "documentId"),
    id: noteDto.diary.documentId,
  },
  watering: noteDto.watering.map(mapWateringDtoToWatering),
});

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
      transformResponse: (response: ICreateNoteResponseDto): INote =>
        mapNoteDtoToNote(response.createNote),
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
        const notes = response.data.notes_connection.nodes.map(mapNoteDtoToNote);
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
