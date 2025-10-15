import { CREATE_DIARY_URL, DIARIES_API_URL } from "@/urls";

import type { IDiariesService, IDiary, ICreateDiaryDto } from "@/interfaces";

import { authTransport } from "@/api";
import {
  buildUpDeleteDiaryApiUrl,
  buildUpDiaryIdApiUrl,
  buildUpUpdateDiaryApiUrl,
} from "@/utils";

export const diariesService: IDiariesService = {
  readDiary: (diaryId = "") =>
    authTransport.get<IDiary>(buildUpDiaryIdApiUrl(diaryId)).then((diary) => ({
      ...diary,
      id: diary.id + "",
      // notes: diary.notes?.map((note) => ({
      //   ...note,
      //   id: note.id + "",
      // })) || [],
    })),
  getDiariesPreviews: () =>
    authTransport.get<IDiary[]>(DIARIES_API_URL).then((diaries) =>
      diaries.map((diary) => ({
        ...diary,
        id: diary.id + "",
        notes:
          diary.notes?.map((note) => ({ ...note, id: note.id + "" })) || [],
      }))
    ),
  createDiary: (createDiaryDto: ICreateDiaryDto) =>
    authTransport
      .put<IDiary>(CREATE_DIARY_URL, createDiaryDto)
      .then((diary) => ({ ...diary, id: diary.id + "" })),
  updateDiary: (diary: IDiary) =>
    authTransport
      .patch<IDiary>(buildUpUpdateDiaryApiUrl(diary.id), diary)
      .then((diary) => ({ ...diary, id: diary.id + "" })),
  deleteDiary: (diaryId = "") =>
    authTransport.delete(buildUpDeleteDiaryApiUrl(diaryId)),
  // exportPlant: (plantId = "") =>
  //   authTransport.get(buildUpExportPlantApiUrl(plantId)).then((res) => {
  //     const image = new Image();
  //     image.src = "data:image/png;base64," + res;
  //     document.body.appendChild(image);

  //     // const imageObjectURL = URL.createObjectURL(res);
  //     // try {
  //     //   const imageBase64 = URL.createObjectURL(res);

  //     //   console.log('imageBase64', imageBase64);
  //     // } catch (e) {
  //     //   console.error(e);
  //     // }

  //     // const image = document.createElement('img');
  //     // image.className = 'test-image';
  //     // image.src = imageObjectURL;

  //     // const container = document.getElementById('root');

  //     // console.log('container', container);
  //     // container?.append(image);

  //     // return res.blob();
  //   }),
};
