const BASE_URL = "http://127.0.0.1:8000"; // your FastAPI

export const api = async (url: string, options: any = {}) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}${url}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    ...options,
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data.detail || "Error");

  return data;
};