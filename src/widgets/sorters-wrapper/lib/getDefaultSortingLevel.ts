import type { SortingLevel } from '../model/sortingLevel';

interface GetDefaultSortingLevelParams {
  level: number;
  disabled?: boolean;
}

export const getDefaultSortingLevel = ({
  level,
  disabled,
}: GetDefaultSortingLevelParams): SortingLevel => {
  return {
    sortingKeys: [
      'yandexMusicStreams',
      'soundCloudStreams',
      'album',
      'artist',
      'genre',
      'country',
      null,
    ],
    currentValue: null,
    sortingDirection: 'asc',
    level,
    disabled,
  };
};
