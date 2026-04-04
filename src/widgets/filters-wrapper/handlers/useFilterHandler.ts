import { useAlbums } from '@/features/albums';
import type { SubmitEventHandler } from 'react';
import { useGetFilteredAlbumsFunction } from '../lib/useGetFilteredAlbumsFunction';

export const useFilterHandler = () => {
  const { setAlbums } = useAlbums();
  const getFilteredAlbums = useGetFilteredAlbumsFunction();

  const handler: SubmitEventHandler<HTMLFormElement> = (event) => {
    const formData = new FormData(event.currentTarget);
    const filteredAlbums = getFilteredAlbums(formData);

    setAlbums(filteredAlbums);
  };

  return handler;
};
