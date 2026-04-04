import type { Album } from '@/entities/album';

export type FilterCallback = (album: Album) => boolean;
