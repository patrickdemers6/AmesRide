/* global Intl */

// Arrival times are local to Ames, even when the rider's device is elsewhere.
const amesClock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago',
  hourCycle: 'h23',
  hour: '2-digit',
  minute: '2-digit',
});

export function getAmesMinutesSinceMidnight(now) {
  const parts = amesClock.formatToParts(now);
  const hours = Number(parts.find((part) => part.type === 'hour').value);
  const minutes = Number(parts.find((part) => part.type === 'minute').value);
  return (hours % 24) * 60 + minutes;
}
