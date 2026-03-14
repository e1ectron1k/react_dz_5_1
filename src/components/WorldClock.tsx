import React, { useState, useEffect } from 'react';

interface WorldClockProps {
  city: string;
  timezoneOffset: number; // в часах
  onRemove: (id: number) => void;
  id: number;
}

const WorldClock: React.FC<WorldClockProps> = ({ city, timezoneOffset, onRemove, id }) => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    // Функция обновления времени
    const updateTime = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000; // текущее время в UTC в миллисекундах
      const cityTime = new Date(utc + timezoneOffset * 3600000);
      setTime(cityTime.toLocaleTimeString('ru-RU', { hour12: false }));
    };

    updateTime(); // сразу установить время
    const intervalId = setInterval(updateTime, 1000);

    // Очистка интервала при размонтировании или изменении зависимости (timezoneOffset)
    return () => clearInterval(intervalId);
  }, [timezoneOffset]); // если смещение изменится, перезапустим интервал

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', display: 'inline-block', minWidth: '200px' }}>
      <h3>{city}</h3>
      <div style={{ fontSize: '1.5rem' }}>{time}</div>
      <button onClick={() => onRemove(id)} style={{ marginTop: '10px' }}>✖</button>
    </div>
  );
};

export default WorldClock;