// Bestätigungsdialog –
import React, { useEffect, useRef } from "react";

type Props = {
  open: boolean;
  title?: string;
  message?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ConfirmDialog({
  open,
  title = "Bestätigen",
  message = "Sind Sie sicher?",
  onCancel,
  onConfirm,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  // Öffnen/Schließen
  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    if (!open && dlg.open) dlg.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="rounded-2xl p-0 backdrop:bg-black/40 shadow-2xl"
    >
      <div className="p-6 w-[420px]">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-700 mb-4">{message}</p>
        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-3 py-2 rounded-md border border-gray-300 bg-white font-semibold hover:bg-gray-50"
          >
            Abbrechen
          </button>
          <button
            onClick={onConfirm}
            className="px-3 py-2 rounded-md border border-red-200 bg-red-100 text-red-800 font-semibold hover:bg-red-200"
          >
            Ja, löschen
          </button>
        </div>
      </div>
    </dialog>
  );
}
