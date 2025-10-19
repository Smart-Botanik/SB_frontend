import { AxiosError } from "axios";

export type TIAxiosError = AxiosError<{ statusCode: number; message: string }>;
