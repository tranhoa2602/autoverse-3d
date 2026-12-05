// The showcase car of the home page's cinematic hero. Its specs are the maker's published figures
// (the DB has no power/acceleration columns), kept with the translations in i18n-ui.ts.
export const HERO = {
  slug: "lamborghini-revuelto-2024",
  name: "Revuelto",
  modelUrl: "/models/lamborghini-revuelto-2024.glb",
  startupAudioUrl: "/audio/lamborghini-startup.mp3",
  // Names and specs are translated in the dictionary (hero.paints, hero.specs), in this order.
  paints: [{ hex: "#ff8a00" }, { hex: "#e6e6e6" }, { hex: "#151515" }, { hex: "#2f7d32" }],
  // Pre-rendered intro (pose(0) → pose(1)) for devices that get frames instead of live 3D (/dev/frames).
  frames: { count: 24, width: 1280, height: 720, dir: "/frames/lamborghini-revuelto-2024" },
} as const;

const smooth = (a: number, b: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};

// One scroll parameter t drives both the live 3D and the frame sequence, so the two always match:
// headlamps on in the dark, they fade as the showroom lights come up, then the car turns to a three-quarter view.
export const pose = (t: number) => ({ lights: 1 - smooth(0.08, 0.5, t), yaw: -0.8 * smooth(0.35, 1, t) });

export const frameUrl = (i: number) => `${HERO.frames.dir}/${String(i).padStart(2, "0")}.webp`;
