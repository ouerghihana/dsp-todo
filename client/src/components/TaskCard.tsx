//  Karte für eine Aufgabe – moderner, hellblauer Look (passend zum Formular)
import React from "react";
import { dueBadge } from "../lib/Dates";
import type { Task } from "../lib/types";

function StatusChip({ status }: { status: Task["status"] }) {
  // 🔹 Farben + Labels je Status (hell, freundlich)
  const map: Record<Task["status"], { label: string; cls: string }> = {
    offen: { label: "Offen", cls: "bg-gray-100 text-gray-700" },
    in_bearbeitung: {
      label: "In Bearbeitung",
      cls: "bg-blue-100 text-blue-700",
    },
    erledigt: { label: "Erledigt", cls: "bg-green-100 text-green-700" },
  };
  const s = map[status];
  return (
    <span
      className={`text-[11px] font-semibold px-2 py-1 rounded-full ${s.cls}`}
    >
      {s.label}
    </span>
  );
}

type Props = {
  task: Task;
  onNext: (id: number) => void;
  onEdit: (t: Task) => void;
  onDelete: (id: number) => void;
};

export default function TaskCard({ task, onNext, onEdit, onDelete }: Props) {
  // 🔹 Fälligkeits-Badge (liefert Label + Farben aus deiner Hilfsfunktion)
  const due = dueBadge(task.due_date ?? undefined);

  return (
    <div
      role="region"
      aria-label={`Aufgabe ${task.title}`}
      // 🔹 Karte: heller Rand, weicher Schatten, zarter Blauton + Hover-Animation
      className="relative group border border-blue-100 bg-white/90 backdrop-blur-md
                 rounded-2xl p-4 shadow-[0_4px_16px_rgba(30,64,175,0.06)]
                 hover:shadow-[0_10px_28px_rgba(30,64,175,0.12)] transition-all duration-300
                 hover:-translate-y-0.5"
    >
      {/* 🔹 Dünner Fortschritts-/Akzentbalken oben (Statusfarbe) */}
      <span
        aria-hidden="true"
        className={`absolute left-4 right-4 top-0 h-1 rounded-b-full
          ${
            task.status === "erledigt"
              ? "bg-green-300"
              : task.status === "in_bearbeitung"
                ? "bg-blue-300"
                : "bg-gray-200"
          }`}
      />

      {/* 🔹 Inhalt: links Text, rechts Aktionen */}
      <div className="grid grid-cols-[1fr_auto] items-start gap-3">
        {/* 🔹 Linke Spalte: Titel, Badges, Beschreibung */}
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {/* Semantische Überschrift + Trunkierung bei langen Titeln */}
            <h3 className="font-semibold text-gray-900 truncate">
              {task.title}
            </h3>

            {/* Status-Badge */}
            <StatusChip status={task.status} />

            {/* Fälligkeit (nutzt deine due-Farben) */}
            <span
              className="text-[11px] font-semibold px-2 py-1 rounded-md border"
              style={{
                background: due.bg,
                color: due.color,
                borderColor: "rgba(147,197,253,.6)", // zarter blauer Rahmen
              }}
              aria-label={`Fälligkeit: ${due.label}`}
            >
              {due.label}
            </span>
          </div>

          {/* Beschreibung – max. 2 Zeilen, ruhiger Grauton */}
          {task.description && (
            <p className="text-[14px] leading-6 text-gray-600 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>

        {/* 🔹 Rechte Spalte: Aktionen (Button-Stile wie im Formular/Toast) */}
        <div className="flex items-center gap-2">
          {task.status !== "erledigt" && (
            <button
              onClick={() => onNext(task.id)}
              aria-label="Nächster Status"
              className="px-3 py-1.5 rounded-md text-sm font-medium
                         bg-blue-100 text-blue-700 border border-blue-200
                         hover:bg-blue-200 transition"
            >
              Next ▷
            </button>
          )}

          <button
            onClick={() => onEdit(task)}
            aria-label="Bearbeiten"
            className="px-3 py-1.5 rounded-md text-sm font-medium
                       bg-gray-100 text-gray-700 border border-gray-200
                       hover:bg-gray-200 transition"
          >
            Edit ✎
          </button>

          <button
            onClick={() => onDelete(task.id)}
            aria-label="Löschen"
            className="px-3 py-1.5 rounded-md text-sm font-semibold
                       bg-red-100 text-red-700 border border-red-200
                       hover:bg-red-200 transition"
          >
            Delete ✖
          </button>
        </div>
      </div>
    </div>
  );
}
