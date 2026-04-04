import { useState, type FC, type SubmitEventHandler } from 'react';
import styles from './styles.module.scss';
import { TextFilter } from './TextFilter';
import { RangeFilter } from './RangeFilter';
import { useResetHandler } from '../handlers/useResetHandler';
import { useFilterHandler } from '../handlers/useFilterHandler';

export const FiltersWrapper: FC = () => {
  const handleReset = useResetHandler();
  const handleFilter = useFilterHandler();

  const [isResetEnabled, setIsResetEnabled] = useState<boolean>(false);
  const turnOffResetEnabling = () => setIsResetEnabled(false);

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
