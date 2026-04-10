import { useState, type Dispatch, type FC, type SetStateAction } from 'react';
import styles from './styles.module.scss';
import { type SortingLevel } from '../model/sortingLevel';
import { Sorter } from './Sorter';
import { useAlbums } from '@/features/albums';
import { getHandleSubmit } from '../lib/handleSubmit';
import { useHandleReset } from '../lib/useHandleReset';

interface SortersWrapperProps {
  setIsResetEnabled: Dispatch<SetStateAction<boolean>>;
}

export const SortersWrapper: FC<SortersWrapperProps> = ({
  setIsResetEnabled,
}) => {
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

  const { handleReset } = useHandleReset({
    setSortingLevel1,
    setSortingLevel2,
    setIsResetEnabled,
  });

  return (
    <form className={styles.sortersWrapper} onSubmit={handleSubmit}>
      <Sorter
        sortingLevel={sortingLevel1}
        setSortingLevel={setSortingLevel1}
        dependantSorterSetter={setSortingLevel2}
        excludedSortingKeys={[sortingLevel2.currentValue]}
      />
      <Sorter
        sortingLevel={sortingLevel2}
        setSortingLevel={setSortingLevel2}
        excludedSortingKeys={[sortingLevel1.currentValue]}
      />

      <button type="button" onClick={handleReset}>
        Сбросить фильтр и сортировку
      </button>
      <button type="submit">Сортировать</button>
    </form>
  );
};
