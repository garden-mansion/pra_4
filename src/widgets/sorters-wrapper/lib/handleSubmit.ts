import type { Dispatch, SetStateAction, SubmitEventHandler } from 'react';
import type { SortingLevel } from '../model/sortingLevel';
import { getAlbumCopy, type Album } from '@/entities/album';

interface GetHandleSubmitParameters {
  sortingLevel1: SortingLevel;
  sortingLevel2: SortingLevel;
  setAlbums: Dispatch<SetStateAction<Album[]>>;
}

export const getHandleSubmit = ({
  sortingLevel1,
  sortingLevel2,
  setAlbums,
}: GetHandleSubmitParameters) => {
  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();

    if (sortingLevel1.currentValue === null) {
      alert('необходимо выбрать хотя бы одно поле для сортировки!');
      return;
    }

    setAlbums((prevAlbums) => {
      const albumsCopy = prevAlbums.map(getAlbumCopy);

      albumsCopy.sort((albumA, albumB) => {
        let diff1: number;

        // если сортировать нужно по числовым значениям (прослушивания на Яндексе или Soundcloud'е)
        if (
          sortingLevel1.currentValue === 'yandexMusicStreams' ||
          sortingLevel1.currentValue === 'soundCloudStreams'
        ) {
          diff1 =
            sortingLevel1.currentValue === 'yandexMusicStreams'
              ? albumA.yandexMusicStreams - albumB.yandexMusicStreams
              : albumA.soundCloudStreams - albumB.soundCloudStreams;
        } else if (
          albumA[sortingLevel1.currentValue!] ===
          albumB[sortingLevel1.currentValue!]
        ) {
          diff1 = 0;
        } else {
          diff1 =
            albumA[sortingLevel1.currentValue!] <
            albumB[sortingLevel1.currentValue!]
              ? -1
              : 1;
        }

        if (sortingLevel1.sortingDirection === 'desc') {
          diff1 = -diff1;
        }

        if (diff1 !== 0 || sortingLevel2.currentValue === null) {
          return diff1;
        }

        // аналогичные проверки для второго уровня сортировки
        let diff2: number;

        if (
          sortingLevel2.currentValue === 'yandexMusicStreams' ||
          sortingLevel2.currentValue === 'soundCloudStreams'
        ) {
          diff2 =
            sortingLevel2.currentValue === 'yandexMusicStreams'
              ? albumA.yandexMusicStreams - albumB.yandexMusicStreams
              : albumA.soundCloudStreams - albumB.soundCloudStreams;
        } else {
          diff2 =
            albumA[sortingLevel2.currentValue] <
            albumB[sortingLevel2.currentValue]
              ? -1
              : 1;
        }

        if (sortingLevel2.sortingDirection === 'desc') {
          diff2 = -diff2;
        }

        return diff2;
      });

      return albumsCopy;
    });
  };

  return handleSubmit;
};
