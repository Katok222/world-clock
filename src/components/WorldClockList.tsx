import WorldClock from './WorldClock';

import type { ClockItem } from '../types/Clock';

interface WorldClockListProps {
  clocks: ClockItem[];
  onRemove: (id: number) => void;
}

function WorldClockList({
  clocks,
  onRemove,
}: WorldClockListProps) {
  return (
    <div className="clock-list">
      {clocks.map((clock) => (
        <WorldClock
          key={clock.id}
          clock={clock}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}

export default WorldClockList;