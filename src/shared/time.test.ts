import { describe, expect, it } from 'vitest';
import { formatDuration, parseTimeOfDay } from './time';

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

describe('parseTimeOfDay', () => {
  const at = (localTime: string) => new Date(localTime).getTime();

  it('reads a time on the same day', () => {
    expect(parseTimeOfDay('19:05', at('2026-12-12T19:30:00'))).toBe(at('2026-12-12T19:05:00'));
  });
  it('picks yesterday for a time just before midnight', () => {
    expect(parseTimeOfDay('23:50', at('2026-12-13T00:10:00'))).toBe(at('2026-12-12T23:50:00'));
  });
  it('picks tomorrow for a time just after midnight', () => {
    expect(parseTimeOfDay('00:10', at('2026-12-12T23:50:00'))).toBe(at('2026-12-13T00:10:00'));
  });
  it('returns null for an empty field', () => {
    expect(parseTimeOfDay('', Date.now())).toBeNull();
  });
});
