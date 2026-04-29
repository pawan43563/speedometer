import { SpeedReading } from "../types/speed-reading";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";

export async function fetchHistory(): Promise<SpeedReading[]> {
  const response = await fetch(`${API_BASE_URL}/history`);
  if (!response.ok) {
    return [];
  }
  return response.json();
}

export async function startSimulation(): Promise<void> {
  await fetch(`${API_BASE_URL}/simulation/start`, { method: "POST" });
}

export async function stopSimulation(): Promise<void> {
  await fetch(`${API_BASE_URL}/simulation/stop`, { method: "POST" });
}
