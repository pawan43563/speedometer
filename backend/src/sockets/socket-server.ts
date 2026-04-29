import { Server as HttpServer } from "http";
import { Server } from "socket.io";
import { env } from "../config/env.js";
import { SpeedReading } from "../types/speed-reading.js";

export class SocketServer {
  private static instance: SocketServer;
  private io: Server;

  private constructor(httpServer: HttpServer) {
    this.io = new Server(httpServer, {
      cors: { origin: env.corsOrigin }
    });
    this.io.on("connection", (socket) => {
      socket.emit("connection-status", { status: "connected" });
    });
  }

  static initialize(httpServer: HttpServer): SocketServer {
    if (!SocketServer.instance) {
      SocketServer.instance = new SocketServer(httpServer);
    }
    return SocketServer.instance;
  }

  static getInstance(): SocketServer {
    if (!SocketServer.instance) {
      throw new Error("Socket server not initialized");
    }
    return SocketServer.instance;
  }

  emitSpeedUpdate(reading: SpeedReading): void {
    this.io.emit("speed-update", reading);
  }
}
