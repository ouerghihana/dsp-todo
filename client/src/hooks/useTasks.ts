//  useTasks – kapselt Laden, CRUD-Operationen, Fehler/Loading & Modals
import { useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";
import type { Task } from "../lib/types";
import { useToast } from "../hooks/UseToast";

export function useTasks() {
  // 🔹 Datenzustände
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 🔹 Modals/Dialoge
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toDeleteId, setToDeleteId] = useState<number | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);

  // 🔹 Toasts
  const { toasts, show, dismiss } = useToast();

  // 🔹 Laden der Daten beim Mount
  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("tasks/");
        setTasks(data.results ?? data);
      } catch {
        setError("Aufgaben konnten nicht geladen werden.");
        show("Fehler beim Laden ", "error");
      } finally {
        setLoading(false);
      }
    })();
  }, [show]);

  // 🔹 Neue Aufgabe einsortieren (Callback für <TaskForm />)
  function handleCreated(newTask: Task) {
    setTasks((prev) => [newTask, ...prev]);
  }

  // 🔹 Statuswechsel-Logik
  const nextStatus = (s: Task["status"]): Task["status"] =>
    s === "offen"
      ? "in_bearbeitung"
      : s === "in_bearbeitung"
        ? "erledigt"
        : "erledigt";

  // 🔹 Nächster Status
  async function handleNext(id: number) {
    const prev = [...tasks];
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) return;

    const updated: Task = {
      ...tasks[idx],
      status: nextStatus(tasks[idx].status),
    };
    setTasks((list) => list.map((t) => (t.id === id ? updated : t)));

    try {
      await api.patch(`tasks/${id}/`, { status: updated.status });
      show("Status aktualisiert 🔄", "success");
    } catch {
      setTasks(prev);
      setError("Aktualisierung fehlgeschlagen.");
      show("Aktualisierung fehlgeschlagen ", "error");
    }
  }

  // 🔹 Bearbeiten starten
  function handleEdit(task: Task) {
    setEditing(task);
    setEditOpen(true);
  }

  // 🔹 Änderungen speichern
  async function saveEdit(patch: Partial<Task>) {
    if (!patch.id) return;
    const prev = [...tasks];

    setTasks((list) =>
      list.map((t) => (t.id === patch.id ? ({ ...t, ...patch } as Task) : t)),
    );

    try {
      await api.patch(`tasks/${patch.id}/`, patch);
      setEditOpen(false);
      setEditing(null);
      show("Änderungen gespeichert ", "success");
    } catch {
      setTasks(prev);
      setError("Speichern fehlgeschlagen.");
      show("Speichern fehlgeschlagen ", "error");
    }
  }

  // 🔹 Löschen anfragen
  function requestDelete(id: number) {
    setToDeleteId(id);
    setConfirmOpen(true);
  }

  // 🔹 Löschen bestätigen (optimistisch)
  async function confirmDelete() {
    if (toDeleteId == null) return;
    const prev = [...tasks];
    setTasks((list) => list.filter((t) => t.id !== toDeleteId));
    setConfirmOpen(false);

    try {
      await api.delete(`tasks/${toDeleteId}/`);
      show("Aufgabe gelöscht ", "success");
    } catch {
      setTasks(prev);
      setError("Löschen fehlgeschlagen.");
      show("Löschen fehlgeschlagen ", "error");
    } finally {
      setToDeleteId(null);
    }
  }

  // 🔹 Zähler für Tabs (Memo für Performance)
  const counts = useMemo(() => {
    const c = { all: tasks.length, offen: 0, in_bearbeitung: 0, erledigt: 0 };
    for (const t of tasks) c[t.status]++;
    return c;
  }, [tasks]);

  return {
    // Daten
    tasks,
    loading,
    error,
    setError,

    // Zähler
    counts,

    // CRUD/Handler
    handleCreated,
    handleNext,
    handleEdit,
    saveEdit,
    requestDelete,
    confirmDelete,

    // Modals
    confirmOpen,
    setConfirmOpen,
    editOpen,
    setEditOpen,
    editing,
    setEditing,

    // Toasts
    toasts,
    dismiss,
    show,
  };
}
