import "dotenv/config";
import mqtt from "mqtt";

const mqttUrl = process.env.MQTT_URL ?? "mqtt://localhost:1883";
const topic = process.env.MQTT_TOPIC ?? "robots/speed";
const interval = Number(process.env.SIMULATION_INTERVAL_MS ?? "1000");
const simulationDeviceId = process.env.SIMULATION_DEVICE_ID ?? "robot-01";

const client = mqtt.connect(mqttUrl);

client.on("connect", () => {
  console.log(`Simulator connected to ${mqttUrl}`);

  setInterval(() => {
    const payload = {
      deviceId: simulationDeviceId,
      speed: Math.floor(Math.random() * 121),
      timestamp: new Date().toISOString()
    };
    client.publish(topic, JSON.stringify(payload));
    console.log(`Published: ${JSON.stringify(payload)}`);
  }, interval);
});
