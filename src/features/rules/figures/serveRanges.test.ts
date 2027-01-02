import { describe, expect, it } from 'vitest';
import { serveRanges } from './serveRanges';

describe('serveRanges', () => {
  it('gives every server one block in a 16-point match with 4 serves', () => {
    expect(serveRanges(16, 4)).toEqual([[[1, 4]], [[5, 8]], [[9, 12]], [[13, 16]]]);
  });

  it('gives the first two servers a second block at 24 points', () => {
    const [a1, b1] = serveRanges(24, 4);
    expect(a1).toEqual([
      [1, 4],
      [17, 20],
    ]);
    expect(b1).toEqual([
      [5, 8],
      [21, 24],
    ]);
  });

  it('does not merge single serves that are not next to each other', () => {
    expect(serveRanges(16, 1)[0]).toEqual([
      [1, 1],
      [5, 5],
      [9, 9],
      [13, 13],
    ]);
  });

  it('covers every point exactly once', () => {
    const points = serveRanges(32, 3)
      .flat()
      .flatMap(([from, to]) => Array.from({ length: to - from + 1 }, (_, i) => from + i))
      .sort((a, b) => a - b);
    expect(points).toEqual(Array.from({ length: 32 }, (_, i) => i + 1));
  });
});
