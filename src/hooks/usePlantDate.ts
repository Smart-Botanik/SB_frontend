import { usePlant } from './usePlant';

export const usePlantDate = () => {
  const { plant } = usePlant();

  return plant?.created;
};
