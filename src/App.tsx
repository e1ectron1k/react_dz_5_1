import React, { useState } from 'react';
import WorldClockForm from './components/WorldClockForm';
import WorldClockList from './components/WorldClockList';
import { Clock } from './types';

const App: React.FC = () => {
  const [clocks, setClocks] = useState<Clock[]>([]);

  const handleAddClock = (city: string, timezoneOffset: number) => {
    const newClock: Clock = {
      id: Date.now(),
      city,
      timezoneOffset,
    };
    setClocks((prev) => [...prev, newClock]);
  };

  const handleRemoveClock = (id: number) => {
    setClocks((prev) => prev.filter((clock) => clock.id !== id));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Мировые часы</h1>
      <WorldClockForm onAdd={handleAddClock} />
      <WorldClockList clocks={clocks} onRemove={handleRemoveClock} />
    </div>
  );
};

export default App;