import { cleanUpObject, omit } from "../utils";

import { api } from "./api";
import {
  CREATE_PLANT_MUTATION,
  DELETE_PLANT_MUTATION,
  READ_PLANT_QUERY,
  UPDATE_PLANT_MUTATION,
} from "./graphqlQueries";

import type { IBrandDto } from "@/interfaces/IBrand";
import type { IProduct, IProductDto } from "@/interfaces/IProduct";

import type { TId } from "@/interfaces";
import type {
  ICreatePlantRequestDto,
  IDeletePlantRequestDto,
  IPlant,
  IPlantDto,
  IReadPlantRequestDto,
  IUpdatePlantRequestDto,
  TCreatePlantResponseDto,
  TDeletePlantResponseDto,
  TReadPlantResponseDto,
  TUpdatePlantResponseDto,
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

export const mapPlantDtoToPlant = (plantDto: IPlantDto): IPlant => {
  return {
    ...omit(plantDto, ["documentId", "product"]),
    id: plantDto.documentId,
    product: mapProductDtoToProduct(plantDto.product),
  };
};

const mapPlantFormToDto = (plantForm: ICreatePlantRequestDto["plantForm"], diaryId?: string) => {
  return cleanUpObject({
    diary: diaryId,
    title: plantForm.title,
    product: plantForm.product?.id,
    startedAt: plantForm.startedAt,
    potType: plantForm.potType,
    potSize: plantForm.potSize,
    period: plantForm.period,
    periodDays: plantForm.periodDays,
  });
};

export const plantsApi = api.injectEndpoints({
  endpoints: build => ({
    readPlant: build.query<IPlant, IReadPlantRequestDto>({
      query: ({ plantId }) => ({
        url: "",
        method: "POST",
        body: {
          query: READ_PLANT_QUERY,
          variables: {
            documentId: plantId,
          },
        },
      }),
      transformResponse: (response: TReadPlantResponseDto): IPlant =>
        mapPlantDtoToPlant(response.data.plant),
      providesTags: result => (result ? [{ type: "Plant", id: result.id }] : []),
    }),
    createPlant: build.mutation<TId, ICreatePlantRequestDto>({
      query: ({ plantForm, diaryId }) => {
        return {
          url: "",
          method: "POST",
          body: {
            query: CREATE_PLANT_MUTATION,
            variables: {
              data: mapPlantFormToDto(plantForm, diaryId),
            },
          },
        };
      },
      transformResponse: (response: TCreatePlantResponseDto): TId => ({
        id: response.data.createPlant.documentId,
      }),
      invalidatesTags: (_result, _error, { diaryId }) => {
        return [
          { type: "Plant", id: "LIST" },
          { type: "Diary", id: diaryId },
        ];
      },
    }),
    updatePlant: build.mutation<IPlant, IUpdatePlantRequestDto>({
      query: ({ documentId, ...data }) => {
        return {
          url: "",
          method: "POST",
          body: {
            query: UPDATE_PLANT_MUTATION,
            variables: {
              documentId,
              data: cleanUpObject({
                title: data.title,
                product: data.product,
                startedAt: data.startedAt,
                potType: data.potType,
                potSize: data.potSize,
                period: data.period,
                periodDays: data.periodDays,
              }),
            },
          },
        };
      },
      transformResponse: (response: TUpdatePlantResponseDto): IPlant =>
        mapPlantDtoToPlant(response.data.updatePlant),
      invalidatesTags: (_result, _error, { documentId, diary }) => {
        const tags: Array<{ type: "Plant" | "Diary"; id: string }> = [
          { type: "Plant", id: documentId },
          { type: "Plant", id: "LIST" },
          { type: "Diary", id: "LIST" },
        ];
        if (diary) {
          tags.push({ type: "Diary", id: diary });
        }
        return tags;
      },
    }),
    deletePlant: build.mutation<TId, IDeletePlantRequestDto>({
      query: ({ plantId }) => ({
        url: "",
        method: "POST",
        body: {
          query: DELETE_PLANT_MUTATION,
          variables: {
            documentId: plantId,
          },
        },
      }),
      transformResponse: (response: TDeletePlantResponseDto): TId => ({
        id: response.data.deletePlant.documentId,
      }),
      invalidatesTags: (_result, _error, { plantId }) => {
        return [
          { type: "Plant", id: plantId },
          { type: "Plant", id: "LIST" },
          { type: "Diary", id: "LIST" },
        ];
      },
    }),
  }),
});

export const {
  useCreatePlantMutation,
  useDeletePlantMutation,
  useReadPlantQuery,
  useUpdatePlantMutation,
} = plantsApi;
