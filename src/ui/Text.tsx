import type { ReactNode } from 'react';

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
