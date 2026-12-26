// A node in the search graph is a square and the set of prints recovered.
export type Board = {
  n: number;
  start: number;
  goal: number;
  blocks: number[];
  prints: number[];
  par: number;
};
export type Trail = {
  level: number;
  path: number[];
  cursor: number;
  best: Record<number, number>;
};
export const emptyTrail = (): Trail => ({
  level: 0,
  path: [],
  cursor: 0,
  best: {},
});
export function jumps(b: Board, pos: number, mask: number) {
  const result: number[] = [];
  for (const dx of [-2, -1, 1, 2])
    for (const sign of [-1, 1]) {
      const x = (pos % b.n) + dx,
        y = Math.floor(pos / b.n) + sign * (3 - Math.abs(dx)),
        id = x + b.n * y;
      if (
        x >= 0 &&
        y >= 0 &&
        x < b.n &&
        y < b.n &&
        !b.blocks.includes(id) &&
        (id !== b.goal || mask === (1 << b.prints.length) - 1)
      )
        result.push(id);
    }
  return result;
}
export function take(b: Board, mask: number, p: number) {
  let i = b.prints.indexOf(p);
  return i < 0 ? mask : mask | (1 << i);
}
export function route(b: Board, p = b.start, mask = 0) {
  const q: [number, number, number[]][] = [[p, mask, []]],
    seen = new Set<number>();
  for (let [pos, bits, steps] of q) {
    if (pos === b.goal) return steps;
    let k = pos * 8 + bits;
    if (seen.has(k)) continue;
    seen.add(k);
    for (let dest of jumps(b, pos, bits))
      q.push([dest, take(b, bits, dest), steps.concat(dest)]);
  }
  return [];
}
// Fixed seed and stable shuffle preserve level identities across devices.
function make(i: number): Board {
  let seed = (i + 17) * 2917;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  let band = Math.floor(i / 12),
    n = 5 + band,
    par = 2 + 3 * band + Math.floor((i % 12) / 3);
  for (let attempt = 0; attempt < 3000; attempt++) {
    let cells = Array.from({ length: n * n }, (_, j) => j);
    for (let j = cells.length - 1; j > 0; j--) {
      let k = Math.floor(rand() * (j + 1));
      [cells[j], cells[k]] = [cells[k], cells[j]];
    }
    let b: Board = {
      n,
      par,
      start: cells[0],
      goal: cells[1],
      prints: cells.slice(2, 3 + band),
      blocks: cells.slice(
        3 + band,
        3 + band + (i === 0 ? 0 : 2 + band * 3 + (i % 3)),
      ),
    };
    if (i === 0) b = { n, par, start: 20, goal: 8, prints: [11], blocks: [] };
    if (route(b).length === par && jumps(b, b.start, 0).length >= 2) return b;
  }
  throw Error("No layout " + i);
}
export const boards = Array.from({ length: 36 }, (_, i) => make(i));
export function position(t: Trail) {
  const b = boards[t.level];
  let pos = b.start,
    mask = 0;
  for (let i = 0; i < t.cursor; i++) {
    pos = t.path[i];
    mask = take(b, mask, pos);
  }
  return { b, pos, mask };
}
export function validTrail(t: Trail) {
  if (
    !Number.isInteger(t.level) ||
    !boards[t.level] ||
    !Array.isArray(t.path) ||
    !Number.isInteger(t.cursor) ||
    t.cursor < 0 ||
    t.cursor > t.path.length ||
    !t.best ||
    typeof t.best !== "object" ||
    Array.isArray(t.best)
  )
    return false;
  const b = boards[t.level];
  let pos = b.start,
    mask = 0;
  for (let v of t.path) {
    if (pos === b.goal || !jumps(b, pos, mask).includes(v)) return false;
    pos = v;
    mask = take(b, mask, pos);
  }
  return Object.entries(t.best).every(
    ([k, v]) => boards[+k] && Number.isSafeInteger(v) && v >= boards[+k].par,
  );
}
