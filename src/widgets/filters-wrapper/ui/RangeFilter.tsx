import type { FC } from 'react';

interface RangeFilterProps {
  name: string;
  labelFrom: string;
  labelTo: string;
}

export const RangeFilter: FC<RangeFilterProps> = ({
  name,
  labelFrom,
  labelTo,
}) => {
  const from = `${name}-from`;
  const to = `${name}-to`;
  return (
    <p>
      <label htmlFor={from}>{labelFrom}</label>
      <input type="number" name={from} id={from} />

      <label htmlFor={to}>{labelTo}</label>
      <input type="number" name={to} id={to} />
    </p>
  );
};
