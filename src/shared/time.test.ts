import { describe, expect, it } from 'vitest';
import { formatDuration } from './time';

describe('formatDuration', () => {
  it('shows minutes and seconds', () => {
    expect(formatDuration(65_000)).toBe('1:05');
  });
  it('adds hours after 60 minutes', () => {
    expect(formatDuration(3_725_000)).toBe('1:02:05');
  });
  it('shows 0:00 for negative values', () => {
    expect(formatDuration(-5000)).toBe('0:00');
  });
});
