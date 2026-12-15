export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export async function apiRequest(path) {
  const response = await fetch(`${API_URL}${path}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Request failed.");
  }
  return data;
}
