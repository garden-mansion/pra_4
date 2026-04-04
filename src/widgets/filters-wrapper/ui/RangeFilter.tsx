import { useEffect, useState, type ChangeEventHandler, type FC } from 'react';

interface RangeFilterProps {
  name: string;
  labelFrom: string;
  labelTo: string;
  isResetEnabled: boolean;
  turnOffResetEnabling: () => void;
}

export const RangeFilter: FC<RangeFilterProps> = ({
  name,
  labelFrom,
  labelTo,
  isResetEnabled,
  turnOffResetEnabling,
}) => {
  const from = `${name}-from`;
  const to = `${name}-to`;

  const [valueFrom, setValueFrom] = useState<string>('');
  const [valueTo, setValueTo] = useState<string>('');

  const handleChangeFrom: ChangeEventHandler<HTMLInputElement> = (event) => {
    const { value } = event.currentTarget;
    setValueFrom(value);
  };

  const handleChangeTo: ChangeEventHandler<HTMLInputElement> = (event) => {
    const { value } = event.currentTarget;
    setValueTo(value);
  };

  useEffect(() => {
    if (isResetEnabled) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValueFrom('');
      setValueTo('');
      turnOffResetEnabling();
    }
  }, [isResetEnabled, turnOffResetEnabling]);

  return (
    <p>
      <label htmlFor={from}>{labelFrom}</label>
      <input
        type="number"
        name={from}
        id={from}
        value={valueFrom}
        onChange={handleChangeFrom}
      />

      <label htmlFor={to}>{labelTo}</label>
      <input
        type="number"
        name={to}
        id={to}
        value={valueTo}
        onChange={handleChangeTo}
      />
    </p>
  );
};
