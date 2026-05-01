const BASE_URL = "http://127.0.0.1:8000";

export const predictFertilizer = async (data: any, token: string) => {
  const res = await fetch(`${BASE_URL}/predict-fertilizer`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  return res.json();
};