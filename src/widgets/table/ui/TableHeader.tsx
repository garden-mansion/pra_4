import type { FC } from 'react';
import { mapHeaderToTh } from '../lib/mapHeaderToTh';

import styles from './style.module.scss';

interface TableHeaderProps {
  headers: string[];
}

export const TableHeader: FC<TableHeaderProps> = ({ headers }) => (
  <thead className={styles.table__header}>
    <tr>{headers.map(mapHeaderToTh)}</tr>
  </thead>
);
