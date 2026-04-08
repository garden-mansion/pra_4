import { type Album } from '@/entities/album';
import type { SortingLevel } from '../model/sortingLevel';
import { type Dispatch, type FC, type SetStateAction } from 'react';
import { getHandleSelectedSortingKeyChange } from '../lib/handleSelectedSortingKeyChange';
import { getHandleSelectedSortingDirectionChange } from '../lib/handleSelectedSortingDirectionChange';
import { useMapSortingKeyToSelectOption } from '../lib/mapSortingKeyToSelectOption';

interface SorterProps {
  sortingLevel: SortingLevel;
  setSortingLevel: Dispatch<SetStateAction<SortingLevel>>;
  dependantSorterSetter?: Dispatch<SetStateAction<SortingLevel>>;
  excludedSortingKeys?: (keyof Album | null)[];
}

export const Sorter: FC<SorterProps> = ({
  sortingLevel,
  setSortingLevel,
  dependantSorterSetter,
  excludedSortingKeys,
}) => {
  const { sortingKeys, currentValue, sortingDirection, level, disabled } =
    sortingLevel;

  const sortingKeyName = `sorting-level-${level}`;
  const sortingDirectionName = `${sortingKeyName}-direction`;

  const { handleSelectedSortingKeyChange } = getHandleSelectedSortingKeyChange({
    setSortingLevel,
    dependantSorterSetter,
  });

  const { handleSelectedSortingDirectionChange } =
    getHandleSelectedSortingDirectionChange({ setSortingLevel });

  const mapSortingKeyToSelectOption = useMapSortingKeyToSelectOption({
    excludedSortingKeys,
  });

  return (
    <div>
      <p>Уровень {level}</p>
      <p>Сортировать по:</p>

      <select
        name={sortingKeyName}
        id={sortingKeyName}
        disabled={disabled}
        value={currentValue ?? 'none'}
        onChange={handleSelectedSortingKeyChange}
      >
        {sortingKeys.map(mapSortingKeyToSelectOption)}
      </select>

      <select
        name={sortingDirectionName}
        id={sortingDirectionName}
        disabled={currentValue === null || disabled}
        value={sortingDirection}
        onChange={handleSelectedSortingDirectionChange}
      >
        <option value="asc">По возрастанию</option>
        <option value="desc">По убыванию</option>
      </select>
    </div>
  );
};
