import { useState, type FC } from 'react';
import styles from './styles.module.scss';
import { type SortingLevel } from '../model/sortingLevel';
import { Sorter } from './Sorter';
import { useAlbums } from '@/features/albums';
import { getHandleSubmit } from '../lib/handleSubmit';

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

  const handleSubmit = getHandleSubmit({
    sortingLevel1,
    sortingLevel2,
    setAlbums,
  });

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
