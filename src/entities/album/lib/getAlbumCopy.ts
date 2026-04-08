import type { Album } from '../model/album';

export const getAlbumCopy = (originAlbum: Album): Album => {
  const {
    album,
    artist,
    genre,
    country,
    yandexMusicStreams,
    soundCloudStreams,
  } = originAlbum;
  return {
    album,
    artist,
    genre,
    country,
    yandexMusicStreams,
    soundCloudStreams,
  };
};
