import styles from '../ui/style.module.scss';

export const mapNumberToPageItem =
  (currentPage: number, setCurrentPage: (page: number) => void) =>
  (page: number) => (
    <span
      className={
        currentPage === page
          ? `${styles['pagination__item--active']} ${styles.pagination__item}`
          : styles.pagination__item
      }
      key={page}
      onClick={() => setCurrentPage(page)}
    >
      {page}
    </span>
  );
