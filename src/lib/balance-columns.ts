// Splits items into `count` masonry columns whose heights end as level as
// possible. `height` is an item's height relative to the column width (its
// aspect ratio h/w) and `gap` the space between two items, in the same unit.
// Small galleries get the best split by exhaustive search; larger ones fall
// back to placing the tallest items first in the shortest column. Each column
// keeps the items in their original order, and columns are ordered by their
// first item, so the gallery still reads in the given order.
export function balanceColumns<T>(
  items: T[],
  count: number,
  height: (item: T) => number,
  gap = 0.05,
): T[][] {
  const heights = items.map(height);
  const columnHeight = (indexes: number[]) =>
    indexes.reduce((sum, i) => sum + heights[i], 0) +
    Math.max(indexes.length - 1, 0) * gap;
  const spread = (columns: number[][]) => {
    const all = columns.map(columnHeight);
    return Math.max(...all) - Math.min(...all);
  };

  let best: number[][];
  if (items.length <= 12) {
    best = [];
    let bestSpread = Infinity;
    const columns: number[][] = Array.from({ length: count }, () => []);
    const place = (i: number) => {
      if (i === items.length) {
        if (columns.some((c) => c.length === 0)) return;
        const s = spread(columns);
        if (s < bestSpread) {
          bestSpread = s;
          best = columns.map((c) => [...c]);
        }
        return;
      }
      for (const column of columns) {
        column.push(i);
        place(i + 1);
        column.pop();
        // Empty columns are interchangeable: try only the first one.
        if (column.length === 0) break;
      }
    };
    place(0);
  } else {
    best = Array.from({ length: count }, () => []);
    const tallestFirst = heights
      .map((_, i) => i)
      .sort((a, b) => heights[b] - heights[a]);
    for (const i of tallestFirst) {
      const shortest = best.reduce((a, b) =>
        columnHeight(a) <= columnHeight(b) ? a : b,
      );
      shortest.push(i);
    }
  }

  return best
    .filter((c) => c.length > 0)
    .map((c) => [...c].sort((a, b) => a - b))
    .sort((a, b) => a[0] - b[0])
    .map((c) => c.map((i) => items[i]));
}
