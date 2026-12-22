export const W = 360;
export const H = 640;
export const C = {
  ink: "#191423", cream: "#FFF3D6", paper: "#FFF9EA", pink: "#FF4D8D", pinkD: "#D6336C",
  yellow: "#FFD23F", orange: "#FF8A3D", cyan: "#2EC4E6", cyanD: "#1B9BB8", purple: "#7B5CFF",
  purpleD: "#4B2FBF", lime: "#57CC5E", limeL: "#8FE388", red: "#FF4757", gray: "#B8B2C9", white: "#FFFFFF",
};
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => 1 - Math.pow(1 - t, 3);
export const DIRS: [number, number][] = [[1, 0], [0, 1], [-1, 0], [0, -1]];
/** Atmosphere tier from combo / fever. */
export const tierOf = (combo: number, fever: number) =>
  fever > 0 ? 3 : combo >= 20 ? 3 : combo >= 10 ? 2 : combo >= 4 ? 1 : 0;
