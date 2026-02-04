import dayjs from "dayjs";

import { ENutrientUnit } from "../enums";
import { cleanUpObject, omit } from "../utils";

import { api } from "./api";
import {
  CREATE_NOTE_MUTATION,
  DELETE_NOTE_MUTATION,
  READ_LAST_NOTE_QUERY,
  READ_NOTES_QUERY,
  UPDATE_NOTE_MUTATION,
} from "./graphqlQueries";

import type {
  IBrandDto,
  ICreateNoteRequestDto,
  IDeleteNoteDto,
  IGetLastNoteRequestDto,
  IGetLastNoteResponse,
  IGetNotesRequestDto,
  IGetNotesResponse,
  INote,
  INoteDto,
  INoteForm,
  INutrientItem,
  INutrientItemDto,
  IPhotoDto,
  IProduct,
  IProductDto,
  IUpdateNoteRequestDto,
  TCreateNoteResponseDto,
  TGetLastNoteResponseDto,
  TGetNotesResponseDto,
} from "@/interfaces";
import type { ISolution, IWateringItem, IWateringItemDto } from "@/interfaces/Notes/IWatering";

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

const mapPhotoDtoToPhoto = (dto: IPhotoDto) => {
  return {
    uid: dto.documentId,
    name: dto.name,
    url: dto.url,
    documentId: dto.documentId,
    width: dto.width,
    height: dto.height,
    previewUrl: dto.formats?.thumbnail?.url ?? dto.url,
  };
};

const mapNoteDtoToNote = (noteDto: INoteDto): INote => ({
  ...omit(noteDto, ["documentId", "plant", "watering", "photos"]),
  id: noteDto.documentId,
  plant: {
    ...omit(noteDto.plant, "documentId"),
    id: noteDto.plant.documentId,
  },
  watering: noteDto.watering.map(mapWateringDtoToWatering),
  photos: noteDto.photos?.map(mapPhotoDtoToPhoto) ?? [],
});

const mapSolutionToRequest = (solution = {} as ISolution): ISolution => {
  const { ph, tds, volume } = solution;

  return cleanUpObject({
    ...(ph && { ph: { ...ph, value: +ph.value } }),
    ...(tds && { tds: { ...tds, value: +tds.value } }),
    ...(volume && { volume: { ...volume, value: +volume.value } }),
  });
};

/**
 * Преобразует форму заметки в DTO для создания или обновления
 * @param plantId - ID растения
 * @param noteForm - Форма заметки (INoteForm не содержит id)
 * @returns DTO для отправки в GraphQL мутацию
 *
 * Примечание: documentId не включается в DTO:
 * - При создании: documentId генерируется на сервере
 * - При обновлении: documentId передается отдельно в variables.documentId
 */
const mapFormToDto = (plantId: string, noteForm: INoteForm) => {
  console.log("noteForm", noteForm);
  return cleanUpObject({
    // Базовые поля
    title: noteForm.title,
    description: noteForm.description,
    createdAt: noteForm.createdAt,
    period: noteForm.period,
    // Поля даты и порядка
    dayDate: noteForm.dayDate,
    dayOrder: noteForm.dayOrder && +noteForm.dayOrder,
    weekOrder: noteForm.weekOrder && +noteForm.weekOrder,
    // Числовые поля
    height: noteForm.height && +noteForm.height,
    humidity: noteForm.humidity && +noteForm.humidity,
    lightSchedule: noteForm.lightSchedule && +noteForm.lightSchedule,
    // Фото, постеры
    photos: noteForm.photos?.map(photo => photo.id).filter(Boolean),
    // Техники - отправляем массив только если он не пустой
    techniques:
      noteForm.techniques && noteForm.techniques.length > 0 ? noteForm.techniques : undefined,
    // Температура
    temperature: noteForm.temperature && {
      ...noteForm.temperature,
      value: +noteForm.temperature.value,
    },
    // Полив  createdTime
    watering: noteForm.watering?.map(watering => {
      // Преобразуем createdTime в строку формата "HH:mm:ss"
      // TimePicker возвращает dayjs объект, который нужно преобразовать в строку
      const createdTime =
        watering.createdTime && dayjs.isDayjs(watering.createdTime)
          ? dayjs(watering.createdTime).format("HH:mm:ss")
          : watering.createdTime;

      return {
        createdTime,
        drainage: watering.drainage && mapSolutionToRequest(watering.drainage),
        solution: watering.solution && mapSolutionToRequest(watering.solution),
        nutrients:
          watering.nutrients?.map(nutrient => ({
            nutrient_amount: nutrient.amount
              ? {
                  value: +nutrient.amount.value,
                  unit: ENutrientUnit.MLL,
                }
              : null,
            product: nutrient.product?.id || null,
          })) || [],
      };
    }),
    // Связи
    plant: plantId,
    tags: noteForm.tags && noteForm.tags.map(tag => tag.id),
  });
};

export const notesApi = api.injectEndpoints({
  endpoints: build => ({
    createNote: build.mutation<{ noteId: string }, ICreateNoteRequestDto>({
      query: ({ plantId, noteForm }) => {
        return {
          url: "",
          method: "POST",
          body: {
            query: CREATE_NOTE_MUTATION,
            variables: {
              data: {
                ...mapFormToDto(plantId, noteForm),
              },
            },
          },
        };
      },
      invalidatesTags(result, error, { plantId }, meta) {
        return [{ type: "Note" as const, id: `LIST_${plantId}` }];
      },
      transformResponse: (response: TCreateNoteResponseDto): { noteId: string } => {
        return {
          noteId: response.data.createNote.documentId,
        };
      },
    }),
    readNotes: build.query<IGetNotesResponse, IGetNotesRequestDto>({
      query: ({ plantId, pagination }) => ({
        url: "",
        method: "POST",
        body: {
          query: READ_NOTES_QUERY,
          variables: {
            pagination,
            sort: ["createdAt:desc"],
            filters: {
              plant: {
                documentId: {
                  eq: plantId,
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
      providesTags: (result, error, { plantId }) =>
        result
          ? [
              { type: "Note" as const, id: `LIST_${plantId}` },
              ...result.notes.map(note => ({ type: "Note" as const, id: note.id })),
            ]
          : [{ type: "Note" as const, id: `LIST_${plantId}` }],
    }),
    updateNote: build.mutation<INote, IUpdateNoteRequestDto>({
      query: ({ plantId, noteId, noteForm }) => ({
        url: "",
        method: "POST",
        body: {
          query: UPDATE_NOTE_MUTATION,
          variables: {
            documentId: noteId,
            data: mapFormToDto(plantId, noteForm),
          },
        },
      }),
      invalidatesTags: (_result, _error, { noteId }) => {
        return [
          // @todo проверить необходимость id: LIST, вероятно id будет достаточно + выигрыш по перформанс
          // { type: "Note", id: "LIST" },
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
    readLastNote: build.query<IGetLastNoteResponse, IGetLastNoteRequestDto>({
      query: ({ plantId, currentNoteId }) => {
        const filters: Record<string, unknown> = {
          plant: {
            documentId: {
              eq: plantId,
            },
          },
        };

        // Исключаем текущую запись, если она указана
        if (currentNoteId) {
          filters.documentId = {
            ne: currentNoteId,
          };
        }

        return {
          url: "",
          method: "POST",
          body: {
            query: READ_LAST_NOTE_QUERY,
            variables: {
              filters,
              sort: ["createdAt:desc"],
            },
          },
        };
      },
      transformResponse: (response: TGetLastNoteResponseDto): IGetLastNoteResponse => {
        const lastNoteDto = response.data.notes_connection.nodes[0];
        return {
          lastNote: lastNoteDto ? mapNoteDtoToNote(lastNoteDto) : undefined,
        };
      },
      providesTags: result =>
        result?.lastNote
          ? [
              { type: "Note" as const, id: result.lastNote.id },
              { type: "Note" as const, id: "LIST" },
            ]
          : [{ type: "Note" as const, id: "LIST" }],
    }),
  }),
});

export const {
  useCreateNoteMutation,
  useReadLastNoteQuery,
  useReadNotesQuery,
  useUpdateNoteMutation,
  useDeleteNoteMutation,
} = notesApi;
