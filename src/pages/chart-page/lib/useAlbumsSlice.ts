import type { Album } from '@/entities/album';
import { useMemo } from 'react';

interface UseAlbumsSliceParams {
  albums: Album[];
  currentPage: number;
  elementsPerPage: number;
}

export const useAlbumsSlice = ({
  albums,
  currentPage,
  elementsPerPage,
}: UseAlbumsSliceParams) => {
  return useMemo(
    () =>
      albums.slice(
        (currentPage - 1) * elementsPerPage,
        currentPage * elementsPerPage,
      ),
    [albums, currentPage, elementsPerPage],
  );
};
