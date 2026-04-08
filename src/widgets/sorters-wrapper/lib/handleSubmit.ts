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
        let diff1 =
          sortingLevel1.currentValue === 'yandexMusicStreams'
            ? albumA.yandexMusicStreams - albumB.yandexMusicStreams
            : albumA.soundCloudStreams - albumB.soundCloudStreams;

        if (sortingLevel1.sortingDirection === 'desc') {
          diff1 = -diff1;
        }

        if (diff1 !== 0 || sortingLevel2.currentValue === null) {
          return diff1;
        }

        let diff2 =
          sortingLevel2.currentValue === 'yandexMusicStreams'
            ? albumA.yandexMusicStreams - albumB.yandexMusicStreams
            : albumA.soundCloudStreams - albumB.soundCloudStreams;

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
