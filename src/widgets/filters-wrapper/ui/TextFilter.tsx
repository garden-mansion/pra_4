import type { FC } from 'react';

interface TextFilter {
  name: string;
}

export const TextFilter: FC<TextFilter> = ({ name }) => {
  return (
    <p>
      <label htmlFor={name}>{name}</label>
      <input type="text" name={name} id={name} />
    </p>
  );
};
