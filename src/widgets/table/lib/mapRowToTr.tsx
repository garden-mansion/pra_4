import styles from '../ui/style.module.scss';

export const mapRowToTr = (row: string[], rowIndex: number) => (
  <tr key={row[0] + rowIndex.toString()}>
    {row.map((cell, cellIndex) => (
      <td className={styles.table__td} key={cell + cellIndex.toString()}>
        {cell}
      </td>
    ))}
  </tr>
);
