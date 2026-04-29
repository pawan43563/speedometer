import "dotenv/config";

function getEnv(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

function getNumberEnv(name: string, fallback: number): number {
  const rawValue = process.env[name];
  if (!rawValue) {
    return fallback;
  }

  const parsed = Number(rawValue);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`Invalid numeric environment variable: ${name}`);
  }

  return parsed;
}

export const env = {
  port: Number(getEnv("PORT", "4000")),
  databaseUrl: getEnv("DATABASE_URL"),
  mqttUrl: getEnv("MQTT_URL"),
  mqttTopic: getEnv("MQTT_TOPIC", "robots/speed"),
  corsOrigin: getEnv("CORS_ORIGIN", "http://localhost:5173"),
  simulationIntervalMs: getNumberEnv("SIMULATION_INTERVAL_MS", 1000),
  simulationDeviceId: getEnv("SIMULATION_DEVICE_ID", "robot-01")
};
