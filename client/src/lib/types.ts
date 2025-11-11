// Datentyp für einen Task
export type Task = {
  id: number;
  title: string;
  description: string;
  status: "offen" | "in_bearbeitung" | "erledigt";
  due_date: string | null;
  created_at: string;
  updated_at: string;
};
