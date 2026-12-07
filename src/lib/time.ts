/** HH:MM en 24 h para una zona horaria. */
export const formatTime = (date: Date, timeZone: string): string =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone }).format(date);

/** Hora (0–23) en una zona horaria. */
export const hourIn = (date: Date, timeZone: string): number =>
  Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hour12: false, timeZone }).format(date)) % 24;

/** ¿Está dentro del horario de contacto [from, to)? */
export const isWithinHours = (date: Date, timeZone: string, from: number, to: number): boolean => {
  const h = hourIn(date, timeZone);
  return h >= from && h < to;
};
