type Option<T> = { value: T; label: string; ariaLabel?: string };

type Props<T> = {
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
};

/** Pill of toggle buttons: RO/EN, 16/24/32, M/F, Total/Average. */
export const Segmented = <T extends string | number>({ options, value, onChange, ariaLabel }: Props<T>) => (
  <fieldset aria-label={ariaLabel} className="inline-flex min-w-0 gap-0.5 rounded-xl border-0 bg-surface-2 p-0.75">
    {options.map((option) => (
      <button
        key={String(option.value)}
        type="button"
        aria-pressed={option.value === value}
        aria-label={option.ariaLabel}
        onClick={() => onChange(option.value)}
        className="min-h-10.5 min-w-11 cursor-pointer rounded-[9px] px-3 font-semibold aria-pressed:bg-bg aria-pressed:shadow-[0_1px_3px_rgba(0,0,0,.2)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-team-a"
      >
        {option.label}
      </button>
    ))}
  </fieldset>
);
