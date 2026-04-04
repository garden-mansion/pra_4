import { useState, type FC } from 'react';
import styles from './styles.module.scss';
import { TextFilter } from './TextFilter';
import { RangeFilter } from './RangeFilter';
import { useSubmitHandler } from '../handlers/useSubmitHandler';

export const FiltersWrapper: FC = () => {
  const [isResetEnabled, setIsResetEnabled] = useState<boolean>(false);
  const turnOffResetEnabling = () => setIsResetEnabled(false);

  const handleSubmit = useSubmitHandler(setIsResetEnabled);

  return (
    <form className={styles['filters-wrapper']} onSubmit={handleSubmit}>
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
