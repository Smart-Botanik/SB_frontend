import { ELoadingState } from "@/core/enums/ELoadingState";

export interface ILoadingStatus {
  status: ELoadingState;
  errorMessage?: string | null;
}
