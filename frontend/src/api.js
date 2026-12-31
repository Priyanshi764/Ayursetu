export const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

export function apiHeaders(apiKey, headers = {}) {
  const key = typeof apiKey === "string" ? apiKey.trim() : "";
  return key ? { ...headers, "x-api-key": key } : headers;
}
