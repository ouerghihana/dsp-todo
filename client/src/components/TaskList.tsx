// Schlanker Container: nutzt useTasks + useVisibleTasks + Toolbar
import React, { useState } from "react";
import type { Task } from "../lib/types";

import StatsHeader from "./StatsHeader";
import TaskCard from "./TaskCard";
import ConfirmDialog from "./ConfirmDialog";
import EditTaskModal from "./EditTaskModal";
import TaskForm from "./TaskForm";
import TaskToolbar from "./TaskToolbar";
import { ToastViewport } from "../ui/Toast";

import { useTasks } from "../hooks/useTasks";
import { useVisibleTasks, SortDir, SortKey } from "../hooks/useVisibleTasks";

export default function TaskList() {
  // 🔹 Geschäftlogik/CRUD/Toasts/Modals via Hook
  const {
    tasks,
    loading,
    error,

    counts,
    handleCreated,
    handleNext,
    handleEdit,
    saveEdit,
    requestDelete,
    confirmDelete,
    confirmOpen,
    setConfirmOpen,
    editOpen,
    setEditOpen,
    editing,
    setEditing,
    toasts,
    dismiss,
    show,
  } = useTasks();

  // 🔹 UI-Zustände für Filter/Suche/Sortierung
  const [filter, setFilter] = useState<"all" | Task["status"]>("all");
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("due_date");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  // 🔹 Sichtbare Liste (gekapselt)
  const visible = useVisibleTasks(tasks, filter, query, sortKey, sortDir);

  if (loading) {
    return <p className="text-center text-gray-500 mt-10">Lade Aufgaben...</p>;
  }

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg">
      {/* Kopf mit Fortschritt */}
      <StatsHeader tasks={tasks} />

      {/* Toolbar: Filter + Suche + Sortierung */}
      <TaskToolbar
        filter={filter}
        onFilter={setFilter}
        counts={counts}
        query={query}
        onQuery={setQuery}
        sortKey={sortKey}
        sortDir={sortDir}
        onSortKey={setSortKey}
        onToggleDir={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
      />

      {/* Fehlerkasten */}
      {error && (
        <div className="mb-4 rounded border border-red-200 bg-red-50 text-red-700 p-3">
          {error}
        </div>
      )}

      {/* Formular (neue Aufgabe) */}
      <TaskForm onCreated={handleCreated} notify={show} />

      {/* Liste */}
      {visible.length === 0 ? (
        <p className="text-gray-500 text-center">
          Keine Aufgaben in dieser Ansicht
        </p>
      ) : (
        <ul className="space-y-3">
          {visible.map((task) => (
            <li key={task.id}>
              <TaskCard
                task={task}
                onNext={handleNext}
                onEdit={handleEdit}
                onDelete={requestDelete}
              />
            </li>
          ))}
        </ul>
      )}

      {/* Löschbestätigung */}
      <ConfirmDialog
        open={confirmOpen}
        title="Aufgabe löschen?"
        message="Diese Aktion kann nicht rückgängig gemacht werden."
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
      />

      {/* Bearbeiten-Modal */}
      <EditTaskModal
        open={editOpen}
        task={editing}
        onClose={() => {
          setEditOpen(false);
          setEditing(null);
        }}
        onSave={saveEdit}
      />

      {/* Toasts */}
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
