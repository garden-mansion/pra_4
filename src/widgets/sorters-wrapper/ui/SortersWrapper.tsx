import { useState, type FC, type SubmitEventHandler } from 'react';
import styles from './styles.module.scss';
import { type SortingLevel } from '../model/sortingLevel';
import { Sorter } from './Sorter';
import { useAlbums } from '@/features/albums';
import { getAlbumCopy } from '@/entities/album';

export const SortersWrapper: FC = () => {
  const [sortingLevel1, setSortingLevel1] = useState<SortingLevel>({
    sortingKeys: ['yandexMusicStreams', 'soundCloudStreams', null],
    currentValue: null,
    level: 1,
    sortingDirection: 'asc',
  });

  const [sortingLevel2, setSortingLevel2] = useState<SortingLevel>({
    sortingKeys: ['yandexMusicStreams', 'soundCloudStreams', null],
    currentValue: null,
    level: 2,
    sortingDirection: 'asc',
    disabled: true,
  });

  const { setAlbums } = useAlbums();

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

  return (
    <form className={styles.sortersWrapper} onSubmit={handleSubmit}>
      <Sorter
        sortingLevel={sortingLevel1}
        setSortingLevel={setSortingLevel1}
        dependantSorterSetter={setSortingLevel2}
      />
      <Sorter
        sortingLevel={sortingLevel2}
        setSortingLevel={setSortingLevel2}
        excludedSortingKeys={[sortingLevel1.currentValue]}
      />

      <button type="submit">Сортировать</button>
    </form>
  );
};
