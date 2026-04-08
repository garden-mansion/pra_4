import type { Album } from '@/entities/album';

export interface SortingLevel {
  sortingKeys: (keyof Album | null)[];
  currentValue: keyof Album | null;
  sortingDirection: 'asc' | 'desc';
  level: number;
  disabled?: boolean;
}
