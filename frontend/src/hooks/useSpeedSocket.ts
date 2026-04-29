import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { SpeedReading } from "../types/speed-reading";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL ?? "http://localhost:4000";

export function useSpeedSocket(onSpeedUpdate: (reading: SpeedReading) => void): string {
  const [status, setStatus] = useState("disconnected");

  useEffect(() => {
    const socket: Socket = io(SOCKET_URL, {
      transports: ["websocket"]
    });

    socket.on("connect", () => setStatus("connected"));
    socket.on("disconnect", () => setStatus("disconnected"));
    socket.on("speed-update", onSpeedUpdate);

    return () => {
      socket.disconnect();
    };
  }, [onSpeedUpdate]);

  return status;
}
