import { AxiosError } from "axios";

export interface IAxiosError
  extends AxiosError<{ statusCode: number; message: string }> {}
