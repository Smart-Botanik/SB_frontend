import { ELoadingState } from "@/enums/ELoadingState";

export interface ILoadingStatus {
  status: ELoadingState;
  errorMessage?: string | null;
}
