import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'go' | 'stop';
type Size = 'md' | 'xl';
type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  shortLabel?: string;
  variant?: Variant;
  size?: Size;
  pulse?: boolean;
};

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: 'bg-ink text-bg',
  secondary: 'bg-surface-2 text-ink',
  go: 'bg-team-a text-white',
  stop: 'bg-bad text-white',
};

const SIZE_CLASSES: Record<Size, string> = {
  md: 'min-h-[52px] text-lg phone-land:min-h-[46px] phone-land:text-base',
  xl: 'min-h-16 text-[22px] phone-land:min-h-14 phone-land:text-xl',
};

export const Button = ({
  label,
  shortLabel,
  variant = 'secondary',
  size = 'md',
  pulse = false,
  className = '',
  ...rest
}: Props) => (
  <button
    type="button"
    className={[
      'cursor-pointer rounded-[14px] px-3.5 py-1 leading-tight font-semibold phone-land:px-2.5',
      'disabled:cursor-default disabled:opacity-[.45]',
      'focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-team-a',
      VARIANT_CLASSES[variant],
      SIZE_CLASSES[size],
      pulse ? 'animate-pulse-stop motion-reduce:animate-none' : '',
      className,
    ].join(' ')}
    {...rest}
  >
    {shortLabel ? (
      <>
        <span className="phone-land:hidden">{label}</span>
        <span className="hidden phone-land:inline">{shortLabel}</span>
      </>
    ) : (
      label
    )}
  </button>
);

/** Small grey button: "Edit", "Start now", "Save". */
export const SmallButton = ({ label, onClick }: { label: string; onClick: () => void }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-11 cursor-pointer rounded-[10px] bg-surface-2 px-3 font-semibold text-ink focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-team-a"
    >
      {label}
    </button>
  );
};
