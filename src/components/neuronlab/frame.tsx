/**
 * The shared coordinate frame every NeuronLab figure draws in.
 *
 * One size for every scene so figures sit at the same scale next to each other
 * and the caption line never moves between steps.
 */
export const W = 680;
export const H = 520;
export const PAD = 54;

/**
 * Spread onto every figure's root `<svg>`.
 *
 * Deliberately sets no `role`. It used to say `role="img"`, which tells
 * assistive technology the whole subtree is one picture and to ignore what is
 * inside it. That was right while the figures were static. Now every figure
 * type has focusable marks a reader can tab through, and inside `role="img"`
 * those stops exist but announce nothing: the keyboard works and the screen
 * reader stays silent.
 *
 * Three people building interaction into three different figure types each
 * reported this independently, one of them after noticing their own new focus
 * stops read back as nothing at all.
 *
 * `group` is the honest default now that every figure type has marks worth
 * reaching: it exposes the subtree instead of sealing it, and names nothing,
 * which is right because the marks carry their own labels and the figure's
 * caption already names the whole. A figure that goes back to being a single
 * static picture should override this with `role="img"` and an `aria-label`.
 */
export const svgProps = {
  viewBox: `0 0 ${W} ${H}`,
  className: "h-auto w-full text-foreground",
  role: "group" as const,
};

export const MONO = "var(--font-mono)";
