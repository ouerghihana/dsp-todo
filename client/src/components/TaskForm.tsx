//  Formular zum Erstellen einer neuen Aufgabe – breiter, konsistenter Blaustil
import React, { useState } from "react";
import { api } from "../lib/api";
import type { Task } from "../lib/types";

export default function TaskForm({
  onCreated,
  notify, //  toast function comes from parent
}: {
  onCreated: (t: Task) => void;
  notify: (msg: string, type?: "info" | "success" | "error") => void; 
}) {
  // 🔹 Formularzustände
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<Task["status"]>("offen");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Absenden
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.post<Task>("tasks/", {
        title,
        description,
        status,
        due_date: dueDate || null,
      });

      onCreated(data);
      setTitle("");
      setDescription("");
      setStatus("offen");
      setDueDate("");

      notify("Aufgabe erstellt ", "success"); 
    } catch (err: any) {
      const raw =
        err?.response?.data?.title?.[0] ||
        err?.response?.data?.detail ||
        "Fehler: Aufgabe konnte nicht erstellt werden.";

      const msg =
        raw?.toLowerCase?.() === "task with this title already exists."
          ? "Eine Aufgabe mit diesem Titel existiert bereits."
          : raw;

      notify(msg, "error"); // 
    } finally {
      setLoading(false);
    }
  }

  // 🔹 UI – volle Breite der Seiten-Container 
  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Neue Aufgabe erstellen"
      className="relative w-full bg-white/90 backdrop-blur-md p-6 rounded-2xl
                 border border-blue-100 shadow-[0_4px_16px_rgba(30,64,175,0.06)]
                 hover:shadow-[0_10px_28px_rgba(30,64,175,0.10)] transition-all duration-300 mb-6"
    >
      <span className="pointer-events-none absolute left-6 right-6 top-0 h-1 rounded-b-full bg-blue-300" />

      <h3 className="text-xl font-semibold mb-4 text-blue-700">
        Neue Aufgabe hinzufügen
      </h3>


      <input
        className="border border-blue-200 rounded-lg p-2 w-full mb-3
                   focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:outline-none
                   focus:border-blue-400 transition"
        placeholder="Titel *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        minLength={3}
        title="Bitte mindestens 3 Zeichen eingeben."
      />

      <textarea
        className="border border-blue-200 rounded-lg p-2 w-full mb-3
                   focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:outline-none
                   focus:border-blue-400 transition"
        placeholder="Beschreibung (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
      />

      <select
        className="border border-blue-200 rounded-lg p-2 w-full mb-3
                   focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:outline-none
                   focus:border-blue-400 transition"
        value={status}
        onChange={(e) => setStatus(e.target.value as Task["status"])}
      >
        <option value="offen">Offen</option>
        <option value="in_bearbeitung">In Bearbeitung</option>
        <option value="erledigt">Erledigt</option>
      </select>

      <input
        type="date"
        className="border border-blue-200 rounded-lg p-2 w-full mb-4
                   focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:outline-none
                   focus:border-blue-400 transition"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-400 hover:bg-blue-500 hover:shadow-md text-white
             font-medium px-4 py-2 rounded-lg transition-all duration-200"
      >
        {loading ? "Speichere..." : "Erstellen"}
      </button>
    </form>
  );
}
