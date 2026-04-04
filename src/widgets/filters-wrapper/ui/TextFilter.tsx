import { useEffect, useState, type ChangeEventHandler, type FC } from 'react';

interface TextFilter {
  name: string;
  isResetEnabled: boolean;
  turnOffResetEnabling: () => void;
}

export const TextFilter: FC<TextFilter> = ({
  name,
  isResetEnabled,
  turnOffResetEnabling,
}) => {
  const [value, setValue] = useState<string>('');

  const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    const { value } = event.currentTarget;
    setValue(value);
  };

  useEffect(() => {
    if (isResetEnabled) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValue('');
      turnOffResetEnabling();
    }
  }, [isResetEnabled, turnOffResetEnabling]);

  return (
    <p>
      <label htmlFor={name}>{name}</label>
      <input
        type="text"
        name={name}
        id={name}
        value={value}
        onChange={handleChange}
      />
    </p>
  );
};
