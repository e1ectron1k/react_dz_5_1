import React, { useState } from 'react';

interface WorldClockFormProps {
  onAdd: (city: string, timezoneOffset: number) => void;
}

const WorldClockForm: React.FC<WorldClockFormProps> = ({ onAdd }) => {
  const [city, setCity] = useState('');
  const [offset, setOffset] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const offsetNum = parseFloat(offset);
    if (city.trim() && !isNaN(offsetNum)) {
      onAdd(city.trim(), offsetNum);
      setCity('');
      setOffset('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Город"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        required
      />
      <input
        type="number"
        step="0.5"
        placeholder="Смещение UTC (часы)"
        value={offset}
        onChange={(e) => setOffset(e.target.value)}
        required
      />
      <button type="submit">Добавить</button>
    </form>
  );
};

export default WorldClockForm;