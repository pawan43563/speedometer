import { z } from "zod";
import { env } from "../config/env.js";
import { MqttClientAdapter } from "./mqtt-client.js";
import { SpeedService } from "../services/speed-service.js";
import { SocketServer } from "../sockets/socket-server.js";

const speedPayloadSchema = z.object({
  deviceId: z.string().min(1).max(64),
  speed: z.number().int().nonnegative().max(300),
  timestamp: z.string().datetime()
});

export class SpeedConsumer {
  constructor(
    private readonly mqttClient: MqttClientAdapter,
    private readonly speedService: SpeedService
  ) {}

  start(): void {
    this.mqttClient.onConnect(() => {
      this.mqttClient.subscribe(env.mqttTopic);
      console.log(`Subscribed to ${env.mqttTopic}`);
    });

    this.mqttClient.onMessage(async (topic, payload) => {
      if (topic !== env.mqttTopic) {
        return;
      }

      try {
        const parsed = speedPayloadSchema.parse(JSON.parse(payload.toString()));
        const reading = await this.speedService.saveReading(
          parsed.deviceId,
          parsed.speed,
          parsed.timestamp
        );
        SocketServer.getInstance().emitSpeedUpdate(reading);
      } catch (error) {
        console.error("Invalid telemetry payload:", error);
      }
    });
  }
}
