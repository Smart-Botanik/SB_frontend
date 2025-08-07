import dayjs from 'dayjs';

export const calcDayCount = (firstDate?: string, secondDate?: string) => {
  const dayDifference =
    dayjs(dayjs(secondDate).startOf('day')).diff(
      dayjs(firstDate).startOf('day'),
      'day',
    ) + 1;

  return dayDifference <= 0 ? dayDifference - 1 : dayDifference;
};

export const getDayCountLabel = (count: number) => {
  return `День - ${count}`;
};
