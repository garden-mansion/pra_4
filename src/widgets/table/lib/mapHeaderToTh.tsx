import styles from '../ui/style.module.scss';

export const mapHeaderToTh = (header: string) => (
  <th className={styles.table__td} key={header}>
    {header}
  </th>
);
