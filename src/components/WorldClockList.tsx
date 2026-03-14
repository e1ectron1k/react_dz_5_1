// src/components/WorldClockList.tsx
import React from 'react';
import WorldClock from './WorldClock';
import { Clock } from '../types';

interface WorldClockListProps {
  clocks: Clock[];
  onRemove: (id: number) => void;
}

const WorldClockList: React.FC<WorldClockListProps> = ({ clocks, onRemove }) => {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      {clocks.map((clock) => (
        <WorldClock
          key={clock.id}
          id={clock.id}
          city={clock.city}
          timezoneOffset={clock.timezoneOffset}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
};

export default WorldClockList;