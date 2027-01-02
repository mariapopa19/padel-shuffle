export type ServeRange = [from: number, to: number];

/** Serving order inside a match: A1, B1, A2, B2, each serving `serves` points in a row. */
export const serveSlot = (point: number, serves: number) => Math.floor((point - 1) / serves) % 4;

/** Per slot, the point numbers (1-based) it serves, merged into ranges: [[1, 4], [17, 20]]. */
export const serveRanges = (target: number, serves: number): ServeRange[][] => {
  const slots: ServeRange[][] = [[], [], [], []];
  for (let point = 1; point <= target; point++) {
    const ranges = slots[serveSlot(point, serves)];
    const last = ranges[ranges.length - 1];
    if (last && last[1] === point - 1) last[1] = point;
    else ranges.push([point, point]);
  }
  return slots;
};
