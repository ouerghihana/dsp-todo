// Bearbeitungs-Modal mit Fokus beim Öffnen, ESC-Schließen und konsistenter Typografie
import React, { useEffect, useRef, useState } from "react";
import type { Task } from "../lib/types";

type Props = {
  open: boolean; // Sichtbarkeit
  task: Task | null; // zu bearbeitender Task
  onClose: () => void; // schließen
  onSave: (t: Partial<Task>) => Promise<void>; // speichern
};

export default function EditTaskModal({ open, task, onClose, onSave }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState<string>("");
  const [status, setStatus] = useState<Task["status"]>("offen");
  const [dueDate, setDueDate] = useState<string>("");
  const [saving, setSaving] = useState(false);

  // Felder initialisieren
  useEffect(() => {
    if (task) {
      setTitle(task.title ?? "");
      setDescription(task.description ?? "");
      setStatus(task.status);
      setDueDate(task.due_date ?? "");
    } else {
      setTitle("");
      setDescription("");
      setStatus("offen");
      setDueDate("");
    }
  }, [task]);

  // Öffnen/Schließen + Fokus + ESC
  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
      setTimeout(
        () => dlg.querySelector<HTMLInputElement>("input")?.focus(),
        0,
      );
    }
    if (!open && dlg.open) dlg.close();
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!task) return;
    setSaving(true);
    await onSave({
      id: task.id,
      title,
      description,
      status,
      due_date: dueDate || null,
    });
    setSaving(false);
  }

  return (
    <dialog
      ref={ref}
      className="rounded-2xl p-0 backdrop:bg-black/40 shadow-2xl"
      aria-labelledby="edit-title"
    >
      <form onSubmit={handleSubmit} className="p-6 w-[560px] space-y-3">
        <h3 id="edit-title" className="text-lg font-semibold">
          Aufgabe bearbeiten
        </h3>

        {/* Titel */}
        <input
          className="border rounded-lg p-2.5 w-full"
          placeholder="Titel *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          minLength={3} // // minimales Feedback
          title="Bitte mindestens 3 Zeichen eingeben."
        />

        {/* Beschreibung */}
        <textarea
          className="border rounded-lg p-2.5 w-full"
          placeholder="Beschreibung (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />

        {/* Status */}
        <select
          className="border rounded-lg p-2.5 w-full"
          value={status}
          onChange={(e) => setStatus(e.target.value as Task["status"])}
        >
          <option value="offen">Offen</option>
          <option value="in_bearbeitung">In Bearbeitung</option>
          <option value="erledigt">Erledigt</option>
        </select>

        {/* Fälligkeitsdatum */}
        <input
          type="date"
          className="border rounded-lg p-2.5 w-full"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        {/* Aktionen */}
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-2 rounded-md border border-gray-300 bg-white font-semibold hover:bg-gray-50"
          >
            Abbrechen
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 rounded-md bg-black text-white disabled:opacity-50"
          >
            {saving ? "Speichern..." : "Speichern"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
