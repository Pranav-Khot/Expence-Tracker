const trimTrailingSlash = (value) => value.replace(/\/+$/, "");

export const API_URL = trimTrailingSlash(
  import.meta.env.VITE_API_URL || "http://localhost:4000",
);

export const API_BASE = `${API_URL}/api`;
