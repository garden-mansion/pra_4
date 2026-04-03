import { albumKeyLabel, type Album } from '@/entities/album';
import type { FC } from 'react';
import { TableHeader } from './TableHeader';
import { TableBody } from './TableBody';
import { mapAlbumsToRows } from '../lib/mapAlbumsToRows';
import styles from './style.module.scss';

interface TableProps {
  albums: Album[];
}

export const Table: FC<TableProps> = ({ albums }) => (
  <table className={styles.table}>
    <TableHeader headers={Object.values(albumKeyLabel)} />
    <TableBody rows={mapAlbumsToRows(albums)} />
  </table>
);
