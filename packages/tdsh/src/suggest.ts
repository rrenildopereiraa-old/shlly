/** How many single-letter edits turn `a` into `b`. */
function distance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0]!;
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const current = row[j]!;
      row[j] = Math.min(row[j]! + 1, row[j - 1]! + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
      previous = current;
    }
  }
  return row[b.length]!;
}

/**
 * Up to three choices close to what was typed, closest first: ones it is a
 * prefix of, or that are only a few edits away.
 */
export function closest(input: string, choices: readonly string[]): string[] {
  const typed = input.toLowerCase();
  const limit = Math.max(2, Math.floor(typed.length / 3));
  return choices
    .map((choice) => ({
      choice,
      score: choice.startsWith(typed) ? 0 : distance(typed, choice.toLowerCase()),
    }))
    .filter(({ score }) => score <= limit)
    .sort((a, b) => a.score - b.score)
    .slice(0, 3)
    .map(({ choice }) => choice);
}

/** `Did you mean "lime" or "lime-dark"?`, or nothing when no choice is close. */
export function didYouMean(input: string, choices: readonly string[]): string {
  const matches = closest(input, choices).map((choice) => `"${choice}"`);
  if (matches.length === 0) return "";
  const list =
    matches.length === 1
      ? matches[0]
      : `${matches.slice(0, -1).join(", ")} or ${matches[matches.length - 1]}`;
  return ` Did you mean ${list}?`;
}
