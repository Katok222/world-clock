import { useEffect, useState } from 'react';

import ClockFace from './ClockFace';

import type { ClockItem } from '../types/Clock';

interface WorldClockProps {
  clock: ClockItem;
  onRemove: (id: number) => void;
}

function WorldClock({
  clock,
  onRemove,
}: WorldClockProps) {
  const [currentTime, setCurrentTime] =
    useState<Date>(new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const utcTime =
    currentTime.getTime() +
    currentTime.getTimezoneOffset() * 60000;

  const cityTime = new Date(
    utcTime + clock.timezone * 3600000,
  );

  return (
    <div className="clock-card">
      <div className="clock-header">
        <span>{clock.title}</span>

        <button
          type="button"
          className="remove-btn"
          onClick={() =>
            onRemove(clock.id)
          }
        >
          ×
        </button>
      </div>

      <ClockFace date={cityTime} />

      <div className="digital-time">
        {cityTime.toLocaleTimeString(
          'ru-RU',
          {
            hour12: false,
          },
        )}
      </div>
    </div>
  );
}

export default WorldClock;