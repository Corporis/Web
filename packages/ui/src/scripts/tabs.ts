/** Arrow-key movement in a tab list (WAI-ARIA tabs): the index a key moves
 *  to from `i` among `count` tabs, or -1 for any other key. */
export function nextTab(key: string, i: number, count: number): number {
  const last = count - 1;
  switch (key) {
    case "ArrowRight": return i === last ? 0 : i + 1;
    case "ArrowLeft": return i === 0 ? last : i - 1;
    case "Home": return 0;
    case "End": return last;
    default: return -1;
  }
}
