import { useCallback, useEffect, useState } from "react";
import { HistoryTable } from "./components/HistoryTable";
import { SpeedGauge } from "./components/SpeedGauge";
import { useSpeedSocket } from "./hooks/useSpeedSocket";
import { fetchHistory, startSimulation, stopSimulation } from "./services/api";
import { SpeedReading } from "./types/speed-reading";

export default function App(): JSX.Element {
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [readings, setReadings] = useState<SpeedReading[]>([]);

  const onSpeedUpdate = useCallback((reading: SpeedReading) => {
    setCurrentSpeed(reading.speed);
    setReadings((prev) => [reading, ...prev].slice(0, 10));
  }, []);

  const connectionStatus = useSpeedSocket(onSpeedUpdate);

  useEffect(() => {
    async function bootstrap(): Promise<void> {
      const history = await fetchHistory();
      if (history.length > 0) {
        setCurrentSpeed(history[0].speed);
      }
      setReadings(history);
    }
    void bootstrap();
  }, []);

  return (
    <main className="page">
      <header>
        <h1>Real-Time Speedometer Dashboard</h1>
        <p className={connectionStatus === "connected" ? "status ok" : "status"}>
          Socket: {connectionStatus}
        </p>
      </header>

      <section className="grid">
        <SpeedGauge speed={currentSpeed} />
        <div className="controls-card">
          <h3>Simulation</h3>
          <p>Control sensor data publishing from the backend API.</p>
          <div className="controls">
            <button onClick={() => void startSimulation()}>Start</button>
            <button className="secondary" onClick={() => void stopSimulation()}>
              Stop
            </button>
          </div>
        </div>
      </section>

      <HistoryTable readings={readings} />
    </main>
  );
}
