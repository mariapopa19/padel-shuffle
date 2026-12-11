import { Button } from './Button';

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
