const BASE_URL = import.meta.env.VITE_API_URL;

export async function fetchMessage() {
  const response = await fetch(`${BASE_URL}/api/message`);

  if (!response.ok) {
    throw new Error("Failed to fetch message");
  }

  return response.json();
}
