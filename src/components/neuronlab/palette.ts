/**
 * The figures' colours.
 *
 * The site is monochrome and stays that way. The figures are not, and the
 * reason is legibility rather than decoration: when a lesson shows `v`, `2v`
 * and `-v` at once, three white arrows are three white arrows, and the reader
 * has to track which is which from position alone. Giving each one a colour
 * turns "work out which arrow this label belongs to" into "look at it".
 *
 * Colour here always means something. It is never used to make a figure look
 * livelier, and no figure needs more than three at once.
 *
 * The roles, not the hues, are what renderers should reach for. If a figure
 * wants a colour because "the second one should look different", it wants
 * `compare`. If it wants one because the value is a loss, it wants `bad`.
 *
 * Chosen against this page's near-black card, and checked as a set: `subject`
 * and `compare` are an amber/cyan pair, which stays distinguishable under
 * red-green colour blindness, where a red/green pair would not. `bad` and
 * `good` are only ever used where the figure also says which is which in
 * words, so colour is never the only carrier of the meaning.
 */
export const C = {
  /** The thing the step is about. The one arrow, bar or node being discussed. */
  subject: "#f2b134",
  /** What the subject is being compared against. */
  compare: "#4cc9e8",
  /** A third series, where a figure genuinely needs one. */
  third: "#b49bff",
  /** A loss, an error, a wrong answer, a cost. */
  bad: "#f4796b",
  /** A gain, a correct answer, a result worth having. */
  good: "#5fd6a4",
  /** Plain content with no special role: axes, ordinary geometry. */
  neutral: "#ffffff",
  /** Context the reader should see past: grids, old positions, scaffolding. */
  muted: "#7d7d7d",
} as const;

export type Role = keyof typeof C;

/**
 * A readable backing for text that has to sit over a figure.
 *
 * Labels over a filled shape are the one place these figures reliably go
 * wrong — grey text on a white arrow is invisible, and so is white text on an
 * amber one. A label that cannot clear the geometry gets a plate of the card's
 * own colour behind it instead of being nudged somewhere arbitrary.
 */
export const PLATE = "var(--color-card)";

/** Dims a hex colour toward the background, for context that must recede but
 *  keep its identity — a vector's previous position, say. */
export function fade(hex: string, amount = 0.55): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * (1 - amount));
  const g = Math.round(((n >> 8) & 255) * (1 - amount));
  const b = Math.round((n & 255) * (1 - amount));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}
