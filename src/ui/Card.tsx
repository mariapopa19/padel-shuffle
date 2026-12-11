import type { ReactNode } from 'react';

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
