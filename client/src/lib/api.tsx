// Zentrale Axios-Instanz, damit die Basis-URL nur an einer Stelle liegt
import axios from "axios";

export const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
  headers: { "Content-Type": "application/json" },

});
