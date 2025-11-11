// Feste Reihenfolge für Statuswerte 
import type { Task } from "./types";

export const STATUS_ORDER: Record<Task["status"], number> = {
  offen: 0,
  in_bearbeitung: 1,
  erledigt: 2,
};
