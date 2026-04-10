import { type Dispatch, type FC, type SetStateAction } from 'react';
import styles from './styles.module.scss';
import { TextFilter } from './TextFilter';
import { RangeFilter } from './RangeFilter';
import { useSubmitHandler } from '../handlers/useSubmitHandler';

interface FiltersWrapperProps {
  resetCurrentPage: () => void;
  isResetEnabled: boolean;
  setIsResetEnabled: Dispatch<SetStateAction<boolean>>;
}

export const FiltersWrapper: FC<FiltersWrapperProps> = ({
  resetCurrentPage,
  isResetEnabled,
  setIsResetEnabled,
}) => {
  const turnOffResetEnabling = () => setIsResetEnabled(false);

  const handleSubmit = useSubmitHandler({
    setIsResetEnabled,
    resetCurrentPage,
  });

  return (
    <form className={styles.filtersWrapper} onSubmit={handleSubmit}>
      <TextFilter
        isResetEnabled={isResetEnabled}
        turnOffResetEnabling={turnOffResetEnabling}
        name="album"
      />
      <TextFilter
        isResetEnabled={isResetEnabled}
        turnOffResetEnabling={turnOffResetEnabling}
        name="artist"
      />
      <TextFilter
        isResetEnabled={isResetEnabled}
        turnOffResetEnabling={turnOffResetEnabling}
        name="genre"
      />
      <TextFilter
        isResetEnabled={isResetEnabled}
        turnOffResetEnabling={turnOffResetEnabling}
        name="country"
      />

      <RangeFilter
        name="yandexMusicStreams"
        labelFrom="Яндекс от:"
        labelTo="Яндекс до:"
        isResetEnabled={isResetEnabled}
        turnOffResetEnabling={turnOffResetEnabling}
      />
      <RangeFilter
        name="soundCloudStreams"
        labelFrom="SoundCloud от:"
        labelTo="SoundCloud до:"
        isResetEnabled={isResetEnabled}
        turnOffResetEnabling={turnOffResetEnabling}
      />

      <p>
        <button type="submit" name="filter">
          Подтвердить
        </button>
        <button type="submit" name="reset">
          Очистить
        </button>
      </p>
    </form>
  );
};
