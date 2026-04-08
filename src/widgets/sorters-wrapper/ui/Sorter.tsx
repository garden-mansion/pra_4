import { albumKeyLabel, type Album } from '@/entities/album';
import type { SortingLevel } from '../model/sortingLevel';
import { type Dispatch, type FC, type SetStateAction } from 'react';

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

  const handleSelectedSortingKeyChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const value = event.target.value as keyof Album | 'none';

    setSortingLevel((prevSortingLevel) => ({
      ...prevSortingLevel,
      currentValue: value !== 'none' ? value : null,
    }));

    if (value === 'none') {
      dependantSorterSetter?.((prevSortingLevel) => ({
        ...prevSortingLevel,
        currentValue: null,
        disabled: true,
      }));
      return;
    }

    dependantSorterSetter?.((prevSortingLevel) => ({
      ...prevSortingLevel,
      disabled: false,
    }));
  };

  const handleSelectedSortingDirectionChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const { value } = event.target;
    setSortingLevel((prevSortingLevel) => ({
      ...prevSortingLevel,
      sortingDirection: value as 'asc' | 'desc',
    }));
  };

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
        {sortingKeys.map((sortingKey) => {
          const label = sortingKey ? albumKeyLabel[sortingKey] : 'Нет';
          const disabled = (() => {
            if (sortingKey === null) {
              return false;
            }

            return excludedSortingKeys?.includes(sortingKey);
          })();

          return (
            <option
              key={sortingKey ?? 'none'}
              value={sortingKey ?? 'none'}
              disabled={disabled}
            >
              {label}
            </option>
          );
        })}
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
