//  useVisibleTasks – kapselt Filter, Suche & Sortierung
import { useMemo } from "react";
import type { Task } from "../lib/types";
import { STATUS_ORDER } from "../lib/constants";

export type SortKey = "due_date" | "status" | "title";
export type SortDir = "asc" | "desc";

export function useVisibleTasks(
  tasks: Task[],
  filter: "all" | Task["status"],
  query: string,
  sortKey: SortKey,
  sortDir: SortDir,
) {
  return useMemo(() => {
    // 1) Tab-Filter
    let list = tasks.filter((t) =>
      filter === "all" ? true : t.status === filter,
    );

    // 2) Suche (case-insensitive in Titel + Beschreibung)
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (t) =>
          (t.title ?? "").toLowerCase().includes(q) ||
          (t.description ?? "").toLowerCase().includes(q),
      );
    }

    // 3) Sortierung
    const dir = sortDir === "asc" ? 1 : -1;

    list = [...list].sort((a, b) => {
      if (sortKey === "title") {
        const av = a.title ?? "";
        const bv = b.title ?? "";
        // sensitivity "base" → Groß/Klein & Akzente ignorieren
        return av.localeCompare(bv, "de", { sensitivity: "base" }) * dir;
      }
      if (sortKey === "status") {
        return (STATUS_ORDER[a.status] - STATUS_ORDER[b.status]) * dir;
      }
      // due_date: Nullwerte ans Ende
      const ad = a.due_date
        ? new Date(a.due_date).getTime()
        : Number.POSITIVE_INFINITY;
      const bd = b.due_date
        ? new Date(b.due_date).getTime()
        : Number.POSITIVE_INFINITY;
      return (ad - bd) * dir;
    });

    return list;
  }, [tasks, filter, query, sortKey, sortDir]);
}
