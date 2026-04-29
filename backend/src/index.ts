import express from "express";
import cors from "cors";
import http from "http";
import { env } from "./config/env.js";
import { initializeDatabase } from "./config/database.js";
import { SpeedRepository } from "./repositories/speed-repository.js";
import { SpeedService } from "./services/speed-service.js";
import { SimulationService } from "./services/simulation-service.js";
import { SpeedController } from "./controllers/speed-controller.js";
import { SimulationController } from "./controllers/simulation-controller.js";
import { SocketServer } from "./sockets/socket-server.js";
import { MqttClientAdapter } from "./mqtt/mqtt-client.js";
import { SpeedConsumer } from "./mqtt/speed-consumer.js";

async function main(): Promise<void> {
  await initializeDatabase();

  const app = express();
  const server = http.createServer(app);
  SocketServer.initialize(server);

  const speedRepository = new SpeedRepository();
  const speedService = new SpeedService(speedRepository);
  const mqttClient = MqttClientAdapter.getInstance();
  const simulationService = new SimulationService(mqttClient);
  const speedController = new SpeedController(speedService);
  const simulationController = new SimulationController(simulationService);

  const speedConsumer = new SpeedConsumer(mqttClient, speedService);
  speedConsumer.start();

  app.use(cors({ origin: env.corsOrigin }));
  app.use(express.json());

  app.get("/health", speedController.health);
  app.get("/history", speedController.history);
  app.post("/simulation/start", simulationController.start);
  app.post("/simulation/stop", simulationController.stop);

  server.listen(env.port, () => {
    console.log(`Backend listening on port ${env.port}`);
  });
}

main().catch((error) => {
  console.error("Failed to start backend:", error);
  process.exit(1);
});
