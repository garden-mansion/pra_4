import type { FC } from 'react';
import styles from './styles.module.scss';
import { TextFilter } from './TextFilter';
import { RangeFilter } from './RangeFilter';
import { useResetHandler } from '../handlers/useResetHandler';
import { useSubmitHandler } from '../handlers/useSubmitHandler';

export const FiltersWrapper: FC = () => {
  const handleReset = useResetHandler();
  const handleSubmit = useSubmitHandler();

  return (
    <form className={styles['filters-wrapper']} onSubmit={handleSubmit}>
      <TextFilter name="album" />
      <TextFilter name="artist" />
      <TextFilter name="genre" />
      <TextFilter name="country" />

      <RangeFilter
        name="yandexMusicStreams"
        labelFrom="Яндекс от:"
        labelTo="Яндекс до:"
      />
      <RangeFilter
        name="soundCloudStreams"
        labelFrom="SoundCloud от:"
        labelTo="SoundCloud до:"
      />

      <p>
        <button type="submit">Подтвердить</button>
        <button type="button" onClick={handleReset}>
          Очистить
        </button>
      </p>
    </form>
  );
};
