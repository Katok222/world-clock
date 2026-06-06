import { useState } from 'react';
import './App.css';

import WorldClockForm from './components/WorldClockForm';
import WorldClockList from './components/WorldClockList';

import type { ClockItem } from './types/Clock';

function App() {
const [clocks, setClocks] = useState<ClockItem[]>([]);

const handleAddClock = (
title: string,
timezone: number,
) => {
const newClock: ClockItem = {
id: Date.now(),
title,
timezone,
};


setClocks((prev) => [...prev, newClock]);


};

const handleRemoveClock = (id: number) => {
setClocks((prev) =>
prev.filter((clock) => clock.id !== id),
);
};

return ( <div className="container"> <h1>Мировые часы</h1>


  <WorldClockForm onAdd={handleAddClock} />

  <WorldClockList
    clocks={clocks}
    onRemove={handleRemoveClock}
  />
</div>


);
}

export default App;
