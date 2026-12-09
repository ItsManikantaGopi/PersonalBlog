/**
 * The shared coordinate frame every NeuronLab figure draws in.
 *
 * One size for every scene so figures sit at the same scale next to each other
 * and the caption line never moves between steps.
 */
export const W = 680;
export const H = 520;
export const PAD = 54;

export const svgProps = {
  viewBox: `0 0 ${W} ${H}`,
  className: "h-auto w-full text-foreground",
  role: "img" as const,
};

export const MONO = "var(--font-mono)";
