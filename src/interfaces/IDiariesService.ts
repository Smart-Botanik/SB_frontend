import type { IDiary, ICreateDiaryDto } from "./IDiary";

export interface IDiariesService {
  createDiary: (data: ICreateDiaryDto) => Promise<IDiary>;
  readDiaries: () => Promise<IDiary[]>;
  readDiary: (diaryId?: string) => Promise<IDiary>;
  updateDiary: (data: IDiary) => Promise<IDiary>;
  deleteDiary: (plantId?: string) => Promise<void>;
  // exportPlant: (plantId: string) => Promise<void>;
}
