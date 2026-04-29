import { EventEmitter } from "events";
import { env } from "../config/env.js";
import { MqttClientAdapter } from "../mqtt/mqtt-client.js";

export class SimulationService {
  private timer: NodeJS.Timeout | null = null;
  private readonly events = new EventEmitter();
  constructor(private readonly mqttClient: MqttClientAdapter) {}

  start(): { started: boolean; message: string } {
    if (this.timer) {
      return { started: false, message: "Simulation already running" };
    }

    this.timer = setInterval(() => {
      const payload = {
        deviceId: env.simulationDeviceId,
        speed: Math.floor(Math.random() * 121),
        timestamp: new Date().toISOString()
      };
      this.mqttClient.publish(env.mqttTopic, payload);
      this.events.emit("simulated", payload);
    }, env.simulationIntervalMs);

    return { started: true, message: "Simulation started" };
  }

  stop(): { stopped: boolean; message: string } {
    if (!this.timer) {
      return { stopped: false, message: "Simulation is not running" };
    }
    clearInterval(this.timer);
    this.timer = null;
    return { stopped: true, message: "Simulation stopped" };
  }

  onSimulated(
    listener: (payload: { deviceId: string; speed: number; timestamp: string }) => void
  ): void {
    this.events.on("simulated", listener);
  }
}
