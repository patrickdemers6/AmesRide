import assert from 'node:assert/strict';
import test from 'node:test';

import { getAmesMinutesSinceMidnight } from '../src/components/StopInfo/amesTime.js';

test('a 12:10 PM bus is ten minutes away at noon in Ames in winter and summer', () => {
  const arrival = 12 * 60 + 10;
  for (const instant of ['2026-01-10T18:00:00Z', '2026-07-10T17:00:00Z']) {
    assert.equal(arrival - getAmesMinutesSinceMidnight(new Date(instant)), 10);
  }
});

test('midnight in Ames starts at minute zero', () => {
  assert.equal(getAmesMinutesSinceMidnight(new Date('2026-07-10T05:00:00Z')), 0);
});

test('the Ames clock follows both daylight saving transitions', () => {
  assert.equal(getAmesMinutesSinceMidnight(new Date('2026-03-08T07:59:00Z')), 119);
  assert.equal(getAmesMinutesSinceMidnight(new Date('2026-03-08T08:00:00Z')), 180);
  assert.equal(getAmesMinutesSinceMidnight(new Date('2026-11-01T06:59:00Z')), 119);
  assert.equal(getAmesMinutesSinceMidnight(new Date('2026-11-01T07:00:00Z')), 60);
});
