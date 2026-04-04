import type { Dispatch, SetStateAction, SubmitEventHandler } from 'react';
import { useFilterHandler } from './useFilterHandler';
import { useResetHandler } from './useResetHandler';

export const useSubmitHandler = (
  setIsResetEnabled: Dispatch<SetStateAction<boolean>>,
) => {
  const handleReset = useResetHandler();
  const handleFilter = useFilterHandler();

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();

    const submitter = event.nativeEvent.submitter as HTMLButtonElement;
    const { name } = submitter;

    switch (name) {
      case 'filter': {
        handleFilter(event);
        break;
      }
      case 'reset':
        handleReset();
        setIsResetEnabled(true);
        break;
    }
  };

  return handleSubmit;
};
