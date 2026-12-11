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
