import type { Album } from '@/entities/album';
import type { FilterCallback } from '../model/filterCallbackType';

export const filterByStringValue: FilterCallback = ({ album, key, value }) => {
  return album[key as keyof Album]
    .toString()
    .toLowerCase()
    .includes(value.toString().toLowerCase());
};

export const filterSmallerThanValue: FilterCallback = ({
  album,
  key,
  value,
}) => {
  return (album[key as keyof Album] as number) >= +value;
};

export const filterBiggerThanValue: FilterCallback = ({
  album,
  key,
  value,
}) => {
  return (album[key as keyof Album] as number) <= +value;
};
