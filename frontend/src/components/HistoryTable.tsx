import { SpeedReading } from "../types/speed-reading";

interface HistoryTableProps {
  readings: SpeedReading[];
}


// Displays the last 10 readings in a table
export function HistoryTable({ readings }: HistoryTableProps): JSX.Element {
  return (
    <div className="table-card">
      <h3>Last 10 Readings</h3>
      <table>
        <thead>
          <tr>
            <th>Speed</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {readings.map((reading) => (
            <tr key={reading.id}>
              <td>{reading.speed} km/h</td>
              <td>{new Date(reading.timestamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
