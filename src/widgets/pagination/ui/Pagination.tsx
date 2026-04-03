import type { FC } from 'react';
import styles from './style.module.scss';
import { mapNumberToPageItem } from '../lib/mapNumberToPageItem';
import { getPagesNumbers } from '../lib/getPagesNumbers';

interface PaginationProps {
  totalElements: number;
  elementsPerPage: number;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}

export const Pagination: FC<PaginationProps> = ({
  totalElements,
  elementsPerPage,
  currentPage,
  setCurrentPage,
}) => {
  const pagesNumber = getPagesNumbers({ totalElements, elementsPerPage });

  return (
    <div className={styles.pagination}>
      {pagesNumber.map(mapNumberToPageItem(currentPage, setCurrentPage))}
    </div>
  );
};
