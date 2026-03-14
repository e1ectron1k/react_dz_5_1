// src/types.ts
export interface Clock {
    id: number;
    city: string;
    timezoneOffset: number; // смещение в часах от UTC (например, 3 для Москвы)
  }