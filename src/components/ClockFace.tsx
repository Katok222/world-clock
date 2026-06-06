interface ClockFaceProps {
  date: Date;
}

function ClockFace({
  date,
}: ClockFaceProps) {
  const seconds = date.getSeconds();
  const minutes = date.getMinutes();
  const hours = date.getHours();

  const secondAngle = seconds * 6;

  const minuteAngle =
    minutes * 6 + seconds * 0.1;

  const hourAngle =
    (hours % 12) * 30 +
    minutes * 0.5;

  return (
    <div className="clock-face">
      <div
        className="hand hour-hand"
        style={{
          transform: `rotate(${hourAngle}deg)`,
        }}
      />

      <div
        className="hand minute-hand"
        style={{
          transform: `rotate(${minuteAngle}deg)`,
        }}
      />

      <div
        className="hand second-hand"
        style={{
          transform: `rotate(${secondAngle}deg)`,
        }}
      />

      <div className="clock-center" />
    </div>
  );
}

export default ClockFace;