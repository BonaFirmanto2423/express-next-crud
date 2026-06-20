const API_URL = "http://127.0.0.1:3000/api";

export async function getMahasiswa() {
  const response = await fetch(`${API_URL}/mahasiswa`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  return response.json();
}