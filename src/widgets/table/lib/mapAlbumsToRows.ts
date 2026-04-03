import type { Album } from '@/entities/album';

export const mapAlbumsToRows = (albums: Album[]): string[][] =>
  albums.map((album) => {
    const row: string[] = [];

    for (const key in album) {
      const value = album[key as keyof Album];
      row.push(value.toString());
    }

    return row;
  });
