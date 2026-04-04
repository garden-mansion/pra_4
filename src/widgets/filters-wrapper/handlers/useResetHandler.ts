import { useAlbums } from '@/features/albums';

export const useResetHandler = () => {
  const { resetAlbums } = useAlbums();

  const handler = () => {
    resetAlbums();
  };

  return handler;
};
