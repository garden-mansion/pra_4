import { useState, type FC } from 'react';

import { useAlbums } from '@/features/albums';
import { createArrGraph } from '../lib/createArrGraph';
import { getChartOyCheckboxesChangeHandler } from '../lib/getChartOyCheckboxesChangeHandler';
import { getChartSubmitHandler } from '../lib/getChartSubmitHandler';
import type { ChartType, OXType, OYSettings } from '../model/chartTypes';
import { ChartDraw } from './ChartDraw';
import { OXRadioButton } from './OXRadioButton';
import { OYCheckbox } from './OYCheckbox';

import styles from '../styles/Chart.module.scss';

export const ChartForm: FC = () => {
  const { albums } = useAlbums();

  const [ox, setOx] = useState<OXType>('artist');
  const [oy, setOy] = useState<OYSettings>({
    yandexMusicStreams: true,
    soundCloudStreams: false,
  });

  const [noOyValuesErrorClassName, setNoOyValuesErrorClassName] = useState(
    styles.noOyValuesError_hidden,
  );
  const [chartType, setChartType] = useState<ChartType>('dot');

  const { handleChartSubmit } = getChartSubmitHandler({
    setNoOyValuesErrorClassName,
    setOx,
    setOy,
    setChartType,
  });

  const { handleOyCheckboxesChange } = getChartOyCheckboxesChangeHandler(
    setNoOyValuesErrorClassName,
  );

  return (
    <>
      <h4>Визуализация</h4>
      <form onSubmit={handleChartSubmit}>
        <p> Значение по оси OX: </p>
        <div>
          <OXRadioButton value="artist" ox={ox}>
            Артист
          </OXRadioButton>

          <OXRadioButton value="album" ox={ox}>
            Альбом
          </OXRadioButton>

          <OXRadioButton value="genre" ox={ox}>
            Жанр
          </OXRadioButton>

          <OXRadioButton value="country" ox={ox}>
            Страна
          </OXRadioButton>
        </div>

        <p> Значение по оси OY </p>
        <div>
          <OYCheckbox
            defaultChecked={oy.yandexMusicStreams}
            handleOyCheckboxesChange={handleOyCheckboxesChange}
          >
            Яндекс.Музыка
          </OYCheckbox>
          <OYCheckbox
            defaultChecked={oy.soundCloudStreams}
            handleOyCheckboxesChange={handleOyCheckboxesChange}
          >
            SoundCloud
          </OYCheckbox>
        </div>

        <p>
          <label htmlFor="chart-type">тип диаграммы</label>
          <select name="chart-type" id="chart-type" defaultValue={chartType}>
            <option value="bar">Гистограмма</option>
            <option value="dot">Точечная</option>
          </select>
        </p>

        <p>
          <button type="submit">Построить </button>
        </p>

        <p className={noOyValuesErrorClassName}>
          выберите хотя бы одно значение по оси Y!
        </p>
      </form>

      <ChartDraw
        chartType={chartType}
        data={createArrGraph(albums, ox, oy)}
        isYandexMusicStreamsEnabled={oy.yandexMusicStreams}
        isSoundCloudStreamsEnabled={oy.soundCloudStreams}
      />
    </>
  );
};
