import type { Album } from '@/entities/album';
import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from 'react';

interface UseAlbumsType {
  albums: Album[];
  setAlbums: Dispatch<SetStateAction<Album[]>>;
  allAlbums: Album[];
}

export const AlbumsContext = createContext<UseAlbumsType | null>(null);

export const useAlbums = () => {
  const context = useContext(AlbumsContext);
  if (!context) {
    throw new Error('useAlbums must be used within a AlbumsProvider');
  }

  const { setAlbums, allAlbums } = context;

  const resetAlbums = () => {
    setAlbums(context.allAlbums);
  };

  const getAllAlbumsCopy = () => {
    return [...allAlbums];
  };

  return { ...context, resetAlbums, getAllAlbumsCopy };
};
