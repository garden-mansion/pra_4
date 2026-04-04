import type { Album } from '@/entities/album';

interface FilterCallbackParams {
  album: Album;
  key: string;
  value: FormDataEntryValue;
}

export type FilterCallback = ({
  album,
  key,
  value,
}: FilterCallbackParams) => boolean;
