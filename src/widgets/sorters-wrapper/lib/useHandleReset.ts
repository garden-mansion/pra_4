import { useAlbums } from '@/features/albums';
import type { Dispatch, SetStateAction } from 'react';
import type { SortingLevel } from '../model/sortingLevel';
import { getDefaultSortingLevel } from './getDefaultSortingLevel';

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
    setSortingLevel1(getDefaultSortingLevel({ level: 1 }));
    setSortingLevel2(getDefaultSortingLevel({ level: 2, disabled: true }));

    setIsResetEnabled(true);
    resetAlbums();
  };

  return {
    handleReset,
  };
};
