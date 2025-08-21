import type { IDiary, ICreateDiaryDto, IDiaryPreview } from "../IDiary";

export interface IDiariesService {
  createDiary: (data: ICreateDiaryDto) => Promise<IDiary>;
  getDiariesPreviews: () => Promise<IDiaryPreview[]>;
  readDiary: (diaryId?: string) => Promise<IDiary>;
  updateDiary: (data: IDiary) => Promise<IDiary>;
  deleteDiary: (plantId?: string) => Promise<void>;
}
