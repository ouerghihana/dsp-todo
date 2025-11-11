// Komponente für farbige Status-Badges ("Offen", "In Bearbeitung", "Erledigt")
import React from "react";

// Typdefinition für erlaubte Statuswerte
export type TaskStatus = "offen" | "in_bearbeitung" | "erledigt";

export default function StatusChip({ status }: { status: TaskStatus }) {
  // Map ordnet jedem Status eine Farbe und ein Label zu
  const map: Record<TaskStatus, { label: string; bg: string; text: string }> = {
    offen: { label: "Offen", bg: "#e5e7eb", text: "#111827" }, // grau
    in_bearbeitung: { label: "In Bearbeitung", bg: "#dbeafe", text: "#1e40af" }, // blau
    erledigt: { label: "Erledigt", bg: "#dcfce7", text: "#166534" }, // grün
  };
  const s = map[status];

  // Gibt ein farbiges Label zurück (Chip)
  return (
    <span
      style={{
        background: s.bg,
        color: s.text,
        fontSize: 12,
        padding: "4px 8px",
        borderRadius: 999,
        fontWeight: 600,
      }}
    >
      {s.label}
    </span>
  );
}
