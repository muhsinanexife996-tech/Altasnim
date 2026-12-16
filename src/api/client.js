import axios from "axios";

/* Base URL of the public CMS API, kept in .env:
   VITE_API_BASE_URL=https://YOUR-CMS-DOMAIN/api/v1/public
   Vite reads it at build time, so run `npm run build` again after changing it. */
const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

export const apiEnabled = Boolean(BASE);

export const api = axios.create({
  baseURL: BASE,
  timeout: 10000,
  headers: { Accept: "application/json" },
});

/* GET a public endpoint and return its `data` field, e.g. getContent("/menus") */
export async function getContent(path, config = {}) {
  if (!BASE) throw new Error("VITE_API_BASE_URL is not set in .env");
  const { data } = await api.get(path, config);
  return data.data;
}
