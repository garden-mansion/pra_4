import type { ChangeEventHandler, Dispatch, SetStateAction } from 'react';
import type { SortingLevel } from '../model/sortingLevel';

interface GetHandleSelectedSortingDirectionChangeParams {
  setSortingLevel: Dispatch<SetStateAction<SortingLevel>>;
}

export const getHandleSelectedSortingDirectionChange = ({
  setSortingLevel,
}: GetHandleSelectedSortingDirectionChangeParams) => {
  const handleSelectedSortingDirectionChange: ChangeEventHandler<
    HTMLSelectElement
  > = (event) => {
    const { value } = event.target;
    setSortingLevel((prevSortingLevel) => ({
      ...prevSortingLevel,
      sortingDirection: value as 'asc' | 'desc',
    }));
  };

  return {
    handleSelectedSortingDirectionChange,
  };
};
