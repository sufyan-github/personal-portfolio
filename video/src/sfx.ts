// Sound cues in seconds. Hits start ~0.08s before the visual lands (early reads as synced).
import { content } from "./content";
import { scenes, startOf } from "./timeline";

type Sound = "whoosh" | "swipe" | "pop" | "tick" | "thump";
export type Cue = { at: number; sound: Sound; volume: number };

const EARLY = 0.08;
const cut = (at: number): Cue => ({ at: at - 0.14, sound: "whoosh", volume: 0.5 });
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const hook = startOf("hook");
const intro = startOf("intro");
const numbers = startOf("numbers");
const tour = startOf("tour");
const build = startOf("build");
const cta = startOf("cta");
const beat = scenes.tour / content.tour.length;

export const cues: Cue[] = [
  // hook: headline hit, then keyboard ticks while the code types
  { at: hook, sound: "thump", volume: 0.6 },
  ...range(17).map((i): Cue => ({ at: hook + 0.6 + i * 0.1, sound: "tick", volume: i % 3 === 0 ? 0.22 : 0.14 })),

  // intro: phone rises, chips pop
  cut(intro),
  ...content.chips.map((_, i): Cue => ({ at: intro + 1.1 + i * (5 / 30) - EARLY + 0.1, sound: "pop", volume: 0.32 })),

  // numbers: each row lands with a thump while it counts
  cut(numbers),
  ...content.numbers.flatMap((_, i): Cue[] => {
    const t = numbers + 0.2 + i * 1.1;
    return [
      { at: t - EARLY + 0.12, sound: "thump", volume: 0.42 },
      ...range(6).map((k): Cue => ({ at: t + 0.1 + k * 0.09, sound: "tick", volume: 0.12 })),
    ];
  }),

  // tour: a swipe on every section change
  cut(tour),
  ...range(content.tour.length - 1).map((i): Cue => ({ at: tour + (i + 1) * beat - EARLY, sound: "swipe", volume: 0.42 })),

  // build: stack cards pop in
  cut(build),
  ...content.stack.map((_, i): Cue => ({ at: build + 0.6 + i * (5 / 30) - EARLY + 0.1, sound: "pop", volume: 0.32 })),

  // cta: the link lands
  cut(cta),
  { at: cta + 0.6 + 0.1, sound: "thump", volume: 0.55 },
];
