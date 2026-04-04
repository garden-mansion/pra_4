import type { FC, MouseEventHandler, SubmitEventHandler } from 'react';
import styles from './styles.module.scss';
import { TextFilter } from './TextFilter';
import { RangeFilter } from './RangeFilter';
import { useAlbums } from '@/features/albums';
import type { Album } from '@/entities/album';

export const FiltersWrapper: FC = () => {
  const { setAlbums, resetAlbums, getAllAlbumsCopy } = useAlbums();

  const handleReset: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.stopPropagation();

    resetAlbums();
  };

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    let filteredAlbums: Album[] = getAllAlbumsCopy();

    for (const [key, value] of formData.entries()) {
      if (!key.endsWith('from') && !key.endsWith('to')) {
        filteredAlbums = filteredAlbums.filter((album) =>
          album[key as keyof Album].toString().includes(value.toString()),
        );

        continue;
      }

      if (key.endsWith('from') && value !== '') {
        filteredAlbums = filteredAlbums.filter((album) => {
          const albumKey = key.slice(0, key.indexOf('-from'));
          return (album[albumKey as keyof Album] as number) >= +value;
        });

        continue;
      }

      if (key.endsWith('to') && value !== '') {
        filteredAlbums = filteredAlbums.filter((album) => {
          const albumKey = key.slice(0, key.indexOf('-to'));
          return (album[albumKey as keyof Album] as number) <= +value;
        });
      }
    }

    setAlbums(filteredAlbums);
  };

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
