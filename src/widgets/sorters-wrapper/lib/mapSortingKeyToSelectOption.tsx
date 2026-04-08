import { albumKeyLabel, type Album } from '@/entities/album';
import { useCallback } from 'react';

interface UseMapSortingKeyToSelectOptionParams {
  excludedSortingKeys?: (keyof Album | null)[];
}

export const useMapSortingKeyToSelectOption = ({
  excludedSortingKeys,
}: UseMapSortingKeyToSelectOptionParams) =>
  useCallback(
    (sortingKey: keyof Album | null) => {
      const label = sortingKey ? albumKeyLabel[sortingKey] : 'Нет';
      const disabled =
        sortingKey === null ? false : excludedSortingKeys?.includes(sortingKey);

      return (
        <option
          key={sortingKey ?? 'none'}
          value={sortingKey ?? 'none'}
          disabled={disabled}
        >
          {label}
        </option>
      );
    },
    [excludedSortingKeys],
  );
