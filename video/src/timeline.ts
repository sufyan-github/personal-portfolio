// Scene lengths in seconds. Everything else derives frames from fps.
export const FPS = 30;

export const scenes = {
  hook: 3,
  intro: 5,
  numbers: 5,
  tour: 8,
  build: 5,
  cta: 4,
} as const;

export type SceneKey = keyof typeof scenes;
export const order: SceneKey[] = ["hook", "intro", "numbers", "tour", "build", "cta"];

export const totalSeconds = order.reduce((s, k) => s + scenes[k], 0);

export const startOf = (key: SceneKey): number => {
  let t = 0;
  for (const k of order) {
    if (k === key) return t;
    t += scenes[k];
  }
  return t;
};
