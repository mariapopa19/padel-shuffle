/** − value + (court minutes). */
export const Stepper = ({
  value,
  onDecrement,
  onIncrement,
  decrementLabel,
  incrementLabel,
}: {
  value: string;
  onDecrement: () => void;
  onIncrement: () => void;
  decrementLabel: string;
  incrementLabel: string;
}) => {
  const stepButtonClass =
    'size-11 cursor-pointer rounded-xl bg-surface-2 text-[22px] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-team-a';
  return (
    <div className="inline-flex items-center gap-1.5">
      <button type="button" className={stepButtonClass} onClick={onDecrement} aria-label={decrementLabel}>
        −
      </button>
      <b className="min-w-18.5 text-center whitespace-nowrap">{value}</b>
      <button type="button" className={stepButtonClass} onClick={onIncrement} aria-label={incrementLabel}>
        +
      </button>
    </div>
  );
};
