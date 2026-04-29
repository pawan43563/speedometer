interface SpeedGaugeProps {
  speed: number;
  max?: number;
}


// Converts Speed to Angle and displays on the gauge
export function SpeedGauge({ speed, max = 120 }: SpeedGaugeProps): JSX.Element {
  const safeSpeed = Math.max(0, Math.min(speed, max));
  const angle = (safeSpeed / max) * 180 - 90;

  return (
    <div className="gauge-card">
      <div className="gauge">
        <div className="needle" style={{ transform: `rotate(${angle}deg)` }} />
        <div className="gauge-center" />
      </div>
      <div className="speed-value">{safeSpeed} km/h</div>
    </div>
  );
}
