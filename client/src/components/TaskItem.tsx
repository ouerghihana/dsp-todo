import { useEffect, useState } from "react";
import { api } from "../lib/api";
import type { Task } from "../lib/types";

type Props = {
  task: Task;
  onChanged: (t: Task) => void; // # Callback: Task wurde aktualisiert
  onDeleted: (id: number) => void; // # Callback: Task wurde gelöscht
};

export default function TaskItem({ task, onChanged, onDeleted }: Props) {
  // # Editiermodus (Inline-Editor)
  const [editing, setEditing] = useState(false);

  // # Lokaler Bearbeitungszustand – wird unten via useEffect mit Props synchronisiert
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [status, setStatus] = useState<Task["status"]>(task.status);
  const [dueDate, setDueDate] = useState<string>(task.due_date ?? "");

  const [busy, setBusy] = useState(false); // # Button/Action-Disable
  const [error, setError] = useState<string | null>(null); // # Fehlermeldungen

  // # Wenn sich der Task von außen ändert (z. B. durch Liste/Reload), Felder neu setzen
  useEffect(() => {
    setTitle(task.title);
    setDescription(task.description);
    setStatus(task.status);
    setDueDate(task.due_date ?? "");
  }, [task]);

  // # Hilfsfunktion: lokale Felder auf Original zurücksetzen
  function resetFormToOriginal() {
    setTitle(task.title);
    setDescription(task.description);
    setStatus(task.status);
    setDueDate(task.due_date ?? "");
  }

  // # DELETE: Task entfernen (mit Bestätigung)
  async function remove() {
    // eslint-disable-next-line no-restricted-globals
    if (!confirm("Diesen Task wirklich löschen?")) return;
    setBusy(true);
    setError(null);
    try {
      await api.delete(`tasks/${task.id}/`);
      onDeleted(task.id);
    } catch (err) {
      setError("Löschen fehlgeschlagen.");
    } finally {
      setBusy(false);
    }
  }

  // # PATCH: Task (teilweise) aktualisieren
  async function save() {
    setBusy(true);
    setError(null);
    try {
      const { data } = await api.patch<Task>(`tasks/${task.id}/`, {
        title,
        description,
        status,
        due_date: dueDate || null,
      });
      onChanged(data); // # Elternliste informieren
      setEditing(false); // # Editor schließen
    } catch (err: any) {
      const msg =
        err?.response?.data?.title?.[0] ??
        err?.response?.data?.detail ??
        "Aktualisieren fehlgeschlagen.";
      setError(String(msg));
    } finally {
      setBusy(false);
    }
  }

  // # POST: Status weiterschalten (offen → in_bearbeitung → erledigt → offen)
  async function nextStatus() {
    setBusy(true);
    setError(null);
    try {
      const { data } = await api.post<Task>(`tasks/${task.id}/next_status/`);
      onChanged(data);
      // # Lokalen Zustand mit Serverwerten synchronisieren
      setStatus(data.status);
    } catch {
      setError("Statuswechsel fehlgeschlagen.");
    } finally {
      setBusy(false);
    }
  }

  // # Anzeige im Nicht-Edit-Modus
  if (!editing) {
    return (
      <li className="p-4 border rounded bg-white flex justify-between items-start">
        {/* Linke Seite: Inhalte */}
        <div>
          <div className="font-semibold text-blue-600">{task.title}</div>
          {task.description && (
            <div className="text-sm text-gray-600">{task.description}</div>
          )}
          <div className="text-xs text-gray-500 mt-1">
            Status: {task.status}{" "}
            {task.due_date ? `| Fällig: ${task.due_date}` : ""}
          </div>
          {error && <div className="text-xs text-red-600 mt-1">{error}</div>}
        </div>

        {/* Rechte Seite: Aktionen */}
        <div className="flex gap-2">
          <button
            onClick={nextStatus}
            disabled={busy}
            className="px-3 py-1 rounded border disabled:opacity-50"
            title="Status weiterschalten"
          >
            Next
          </button>
          <button
            onClick={() => setEditing(true)}
            disabled={busy}
            className="px-3 py-1 rounded border disabled:opacity-50"
          >
            Edit
          </button>
          <button
            onClick={remove}
            disabled={busy}
            className="px-3 py-1 rounded bg-red-600 text-white disabled:opacity-50"
          >
            Delete
          </button>
        </div>
      </li>
    );
  }

  // # Anzeige im Edit-Modus
  return (
    <li className="p-4 border rounded bg-white space-y-2">
      <div className="text-sm font-semibold">Aufgabe bearbeiten</div>
      {error && <div className="text-xs text-red-600">{error}</div>}

      {/* Titel */}
      <input
        className="border rounded p-2 w-full"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Beschreibung */}
      <textarea
        className="border rounded p-2 w-full"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* Status */}
      <select
        className="border rounded p-2"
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
        className="border rounded p-2"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      {/* Aktionen */}
      <div className="flex gap-2">
        <button
          onClick={save}
          disabled={busy}
          className="px-3 py-1 rounded bg-black text-white disabled:opacity-50"
        >
          Save
        </button>
        <button
          onClick={() => {
            resetFormToOriginal(); // # Änderungen verwerfen
            setEditing(false);
          }}
          className="px-3 py-1 rounded border"
        >
          Cancel
        </button>
      </div>
    </li>
  );
}
