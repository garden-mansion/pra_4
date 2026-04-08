import type { ChangeEventHandler, Dispatch, SetStateAction } from 'react';
import type { SortingLevel } from '../model/sortingLevel';
import type { Album } from '@/entities/album';

interface GetHandleSelectedSortingKeyChangeParams {
  setSortingLevel: Dispatch<SetStateAction<SortingLevel>>;
  dependantSorterSetter?: Dispatch<SetStateAction<SortingLevel>>;
}

export const getHandleSelectedSortingKeyChange = ({
  setSortingLevel,
  dependantSorterSetter,
}: GetHandleSelectedSortingKeyChangeParams) => {
  const handleSelectedSortingKeyChange: ChangeEventHandler<
    HTMLSelectElement
  > = (event) => {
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

  return {
    handleSelectedSortingKeyChange,
  };
};
