import type { ReactNode } from 'react';
import { Button } from './Button';

/** Bordered section used on every screen except Match. */
export const Card = ({ children, id, className = '' }: { children: ReactNode; id?: string; className?: string }) => {
  return (
    <section id={id} className={`mb-3 rounded-2xl border border-line p-3.5 ${className}`}>
      {children}
    </section>
  );
};

export const CardTitle = ({ children, subtitle }: { children: ReactNode; subtitle?: ReactNode }) => {
  return (
    <h2 className="mb-2.5 flex flex-wrap items-baseline gap-2 font-display text-[25px] leading-[1.1] font-bold">
      {children}
      {subtitle != null && <small className="font-body text-[15px] font-semibold text-muted">{subtitle}</small>}
    </h2>
  );
};

/** Small grey text under controls. Pass the margin you need (default `mt-2 mb-0`). */
export const Note = ({ children, className = 'mt-2 mb-0' }: { children: ReactNode; className?: string }) => {
  return <p className={`text-sm text-muted ${className}`}>{children}</p>;
};

/** Grey label above a value ("Points", "Time", "Court time left"). */
export const Label = ({ children, id }: { children: ReactNode; id?: string }) => {
  return (
    <span id={id} className="block text-[13px] leading-[1.2] text-muted">
      {children}
    </span>
  );
};

/** Rounded name pill (sitting out). */
export const Chip = ({ children }: { children: ReactNode }) => {
  return (
    <span className="rounded-full bg-surface-2 px-3 py-1 text-[15px] font-semibold phone-land:px-2.25 phone-land:py-0.5 phone-land:text-sm">
      {children}
    </span>
  );
};

/** Small grey button: "Edit", "Start now", "Save". */
export const LinkButton = ({ label, onClick }: { label: string; onClick: () => void }) => {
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

/** In-page "are you sure?" box (the browser's confirm() is not used). */
export const ConfirmBox = ({
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: {
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) => {
  return (
    <div className="grid gap-2.5 rounded-[14px] bg-surface p-3 phone-land:gap-1.5 phone-land:p-2">
      <p className="m-0 font-semibold phone-land:text-[15px]">{message}</p>
      <div className="grid grid-cols-2 gap-2">
        <Button variant="stop" label={confirmLabel} onClick={onConfirm} />
        <Button variant="secondary" label={cancelLabel} onClick={onCancel} />
      </div>
    </div>
  );
};

/** Message pill above the tab bar; fades out after ~2 s (parent controls `visible`). */
export const Toast = ({ message, visible }: { message: string; visible: boolean }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        'pointer-events-none fixed bottom-[calc(88px+env(safe-area-inset-bottom))] left-1/2 z-10 max-w-[90vw] -translate-x-1/2',
        'rounded-full bg-ink px-4.5 py-2.5 text-center font-semibold text-bg transition-opacity duration-200',
        'phone-land:bottom-4 phone-land:left-[calc(50%+38px)]',
        visible ? 'opacity-100' : 'opacity-0',
      ].join(' ')}
    >
      {message}
    </div>
  );
};
