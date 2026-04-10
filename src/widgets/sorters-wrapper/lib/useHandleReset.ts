import { useAlbums } from '@/features/albums';
import type { Dispatch, SetStateAction } from 'react';
import type { SortingLevel } from '../model/sortingLevel';

interface UseHandleResetParams {
  setSortingLevel1: Dispatch<SetStateAction<SortingLevel>>;
  setSortingLevel2: Dispatch<SetStateAction<SortingLevel>>;
  setIsResetEnabled: Dispatch<SetStateAction<boolean>>;
}

export const useHandleReset = ({
  setSortingLevel1,
  setSortingLevel2,
  setIsResetEnabled,
}: UseHandleResetParams) => {
  const { resetAlbums } = useAlbums();

  const handleReset = () => {
    setSortingLevel1({
      sortingKeys: ['yandexMusicStreams', 'soundCloudStreams', null],
      currentValue: null,
      level: 1,
      sortingDirection: 'asc',
    });
    setSortingLevel2({
      sortingKeys: ['yandexMusicStreams', 'soundCloudStreams', null],
      currentValue: null,
      level: 2,
      sortingDirection: 'asc',
      disabled: true,
    });

    setIsResetEnabled(true);
    resetAlbums();
  };

  return {
    handleReset,
  };
};
