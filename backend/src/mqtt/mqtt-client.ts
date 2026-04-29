import mqtt, { MqttClient } from "mqtt";
import { env } from "../config/env.js";

export class MqttClientAdapter {
  private static instance: MqttClientAdapter;
  private readonly client: MqttClient;

  private constructor() {
    this.client = mqtt.connect(env.mqttUrl);
  }

  static getInstance(): MqttClientAdapter {
    if (!MqttClientAdapter.instance) {
      MqttClientAdapter.instance = new MqttClientAdapter();
    }
    return MqttClientAdapter.instance;
  }

  onConnect(callback: () => void): void {
    this.client.on("connect", callback);
  }

  onMessage(callback: (topic: string, payload: Buffer) => void): void {
    this.client.on("message", callback);
  }

  subscribe(topic: string): void {
    this.client.subscribe(topic);
  }

  publish(topic: string, payload: object): void {
    this.client.publish(topic, JSON.stringify(payload));
  }
}
