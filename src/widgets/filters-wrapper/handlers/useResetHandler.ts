import { useAlbums } from '@/features/albums';
import type { MouseEventHandler } from 'react';

export const useResetHandler = () => {
  const { resetAlbums } = useAlbums();

  const handler: MouseEventHandler<HTMLButtonElement> = () => {
    resetAlbums();
  };

  return handler;
};
