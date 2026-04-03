export interface Album {
  album: string;
  artist: string;
  genre: string;
  country: string;
  yandexMusicStreams: number;
  soundCloudStreams: number;
}

export const albumKeyLabel: Record<keyof Album, string> = {
  album: 'Альбом',
  artist: 'Исполнитель',
  genre: 'Жанр',
  country: 'Страна',
  yandexMusicStreams: 'Яндекс Музыка',
  soundCloudStreams: 'SoundCloud',
};
