import { IDiaryPreview } from "@/interfaces/IDiary";

export interface IDiariesService {
  getDiaryPreviews: (filers: string[]) => Promise<IDiaryPreview[]>;
}
