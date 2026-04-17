import * as d3 from 'd3';

import { type Album } from '@/entities/album';
import type { OYSettings } from '../model/chartTypes';

export const createArrGraph = (
  data: Album[],
  key: 'album' | 'artist' | 'genre' | 'country',
  oySettings: OYSettings,
) => {
  const groupObj = d3.group(data, (d) => d[key]);
  const arrGraph = [];

  for (const entry of groupObj) {
    // let minMax = d3.extent(entry[1].map((d) => d[yValue]));
    // let minMax: number[] = [];
    let allValues: number[] = [];

    if (oySettings.yandexMusicStreams) {
      // minMax = d3.extent(entry[1].map((d) => d['yandexMusicStreams'])) as [number, number];
      allValues = [
        ...allValues,
        ...entry[1].map((d) => d['yandexMusicStreams']),
      ];
    }

    if (oySettings.soundCloudStreams) {
      // minMax = [
      //   ...minMax,
      //   ...d3.extent(entry[1].map((d) => d['soundCloudStreams'])) as [number, number]
      // ]
      // minMax = d3.extent(minMax) as [number, number];

      allValues = [
        ...allValues,
        ...entry[1].map((d) => d['soundCloudStreams']),
      ];
    }

    const minMax = d3.extent(allValues);

    if (minMax[0] === undefined || minMax[1] === undefined) {
      continue;
    }

    arrGraph.push({ labelX: entry[0], values: minMax });
  }

  // if (key === 'year') {
  // 	arrGraph.sort((a, b) => +a.labelX - +b.labelX);
  // }

  return arrGraph;
};
