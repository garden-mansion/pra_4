import type { FC } from 'react';
import { mapRowToTr } from '../lib/mapRowToTr';

interface TableBodyProps {
  rows: string[][];
}

export const TableBody: FC<TableBodyProps> = ({ rows }) => (
  <tbody>{rows.map(mapRowToTr)}</tbody>
);
