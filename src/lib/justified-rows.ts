/**
 * Justified rows for a photo gallery.
 *
 * Photographs keep their order and their proportions. They are split into
 * rows so that, once every row is scaled to the full width, the rows come out
 * close to an ideal height and close to each other. Every row is full, so the
 * gallery is a clean rectangle: no ragged column ends, no cropping.
 */

/** Splits `weights` into `k` consecutive groups whose sums are as even as possible (classic linear partition). */
function partition(weights: number[], k: number): number[][] {
  const n = weights.length;
  const prefix = [0];
  for (const w of weights) prefix.push(prefix[prefix.length - 1] + w);
  const cost = Array.from({ length: n + 1 }, () =>
    new Array<number>(k + 1).fill(Infinity),
  );
  const cut = Array.from({ length: n + 1 }, () =>
    new Array<number>(k + 1).fill(0),
  );
  for (let i = 1; i <= n; i++) cost[i][1] = prefix[i];
  for (let j = 2; j <= k; j++) {
    for (let i = j; i <= n; i++) {
      for (let x = j - 1; x < i; x++) {
        const worst = Math.max(cost[x][j - 1], prefix[i] - prefix[x]);
        if (worst < cost[i][j]) {
          cost[i][j] = worst;
          cut[i][j] = x;
        }
      }
    }
  }
  const rows: number[][] = [];
  let end = n;
  for (let j = k; j >= 1; j--) {
    const start = j === 1 ? 0 : cut[end][j];
    rows.unshift(Array.from({ length: end - start }, (_, i) => start + i));
    end = start;
  }
  return rows;
}

export type JustifiedRows = {
  /** Indices of the photographs in each row, in order. */
  rows: number[][];
  /** Height of each row in px once it fills the width. */
  heights: number[];
};

/**
 * @param ratios width ÷ height of each photograph, in display order
 * @param width  width available to a row, in px
 * @param gap    space between photographs, in px
 * @param ideal  the row height to aim for, in px
 */
export function justifyRows(
  ratios: number[],
  width: number,
  gap: number,
  ideal: number,
): JustifiedRows {
  const n = ratios.length;
  if (!n) return { rows: [], heights: [] };
  let best: JustifiedRows | null = null;
  let bestScore = Infinity;
  for (let k = 1; k <= n; k++) {
    const rows = partition(ratios, k);
    const heights = rows.map(
      (row) =>
        (width - (row.length - 1) * gap) /
        row.reduce((sum, i) => sum + ratios[i], 0),
    );
    // The row furthest from the ideal height decides; ratios, so too tall and too short count alike.
    const score = Math.max(
      ...heights.map((h) => Math.abs(Math.log(h / ideal))),
    );
    if (score < bestScore) {
      bestScore = score;
      best = { rows, heights };
    }
  }
  return best as JustifiedRows;
}
