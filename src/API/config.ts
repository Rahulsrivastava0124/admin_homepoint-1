// Single source for the backend base URL used by every API call.
export const API_URL: string =
  import.meta.env.VITE_API_URL || "http://localhost:5000";
