import dayjs from "dayjs";

import { DATE_FORMAT } from "@/core/constants";

export const formatDate = (date: Date | string) => dayjs(date, DATE_FORMAT);
export const getNewDate = () => formatDate(new Date()).toString();

export const parseDate = (date: string) => dayjs(date, DATE_FORMAT).toDate();
