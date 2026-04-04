import type { Album } from '@/entities/album';
import { useAlbums } from '@/features/albums';
import { useCallback } from 'react';
import {
  filterBiggerThanValue,
  filterByStringValue,
  filterSmallerThanValue,
} from './albumFilters';

export const useGetFilteredAlbumsFunction = () => {
  const { getAllAlbumsCopy } = useAlbums();

  return useCallback(
    (formData: FormData): Album[] => {
      let filteredAlbums: Album[] = getAllAlbumsCopy();

      for (const [key, value] of formData.entries()) {
        if (!value) {
          continue;
        }

        if (!key.endsWith('from') && !key.endsWith('to')) {
          filteredAlbums = filteredAlbums.filter((album) =>
            filterByStringValue({ album, key, value }),
          );
          continue;
        }

        if (key.endsWith('from')) {
          const albumKey = key.slice(0, key.indexOf('-from'));

          filteredAlbums = filteredAlbums.filter((album) =>
            filterSmallerThanValue({ album, key: albumKey, value }),
          );
          continue;
        }

        const albumKey = key.slice(0, key.indexOf('-to'));

        filteredAlbums = filteredAlbums.filter((album) =>
          filterBiggerThanValue({ album, key: albumKey, value }),
        );
      }

      return filteredAlbums;
    },
    [getAllAlbumsCopy],
  );
};
