import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { getPuzzle } from '../js/engine.js';

const { puzzles } = JSON.parse(readFileSync(new URL('../data/puzzles.json', import.meta.url), 'utf8'));
const day = 86_400_000;

test('keeps the original calendar and supplies a distinct puzzle every day in 2027', () => {
  const dates = puzzles.map(({ date }) => date);
  expect(new Set(dates).size).toBe(dates.length);

  const calendar = [];
  for (let ts = Date.UTC(2026, 0, 2); ts < Date.UTC(2028, 0, 1); ts += day) {
    calendar.push(new Date(ts).toISOString().slice(0, 10));
  }
  expect(dates.filter(date => date <= '2027-12-31')).toEqual(calendar);

  const grids = new Set();
  for (const date of calendar) {
    const puzzle = getPuzzle(date, puzzles);
    expect(puzzle.date).toBe(date);
    const gridKey = puzzle.grid.join(',');
    expect(grids.has(gridKey)).toBe(false);
    grids.add(gridKey);
  }
});
