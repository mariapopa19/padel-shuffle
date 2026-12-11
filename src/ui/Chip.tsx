import type { ReactNode } from 'react';

/** Rounded name pill (sitting out). */
export const Chip = ({ children }: { children: ReactNode }) => {
  return (
    <span className="rounded-full bg-surface-2 px-3 py-1 text-small font-semibold phone-land:px-2.25 phone-land:py-0.5 phone-land:text-sm">
      {children}
    </span>
  );
};
