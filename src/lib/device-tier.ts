export type Tier = "high" | "mid" | "low";

export type TierSignals = {
  reducedMotion: boolean;
  saveData: boolean;
  webgl: boolean;
  renderer: string; // unmasked GPU name, "" when the browser hides it
  cores: number;
  memoryGb: number | null; // navigator.deviceMemory (Chromium only)
  touch: boolean; // primary pointer is coarse (phones, tablets)
};

// Decides how much of the cinematic hero a device gets. Pure so it is testable.
export function pickTier(s: TierSignals): Tier {
  if (s.reducedMotion || s.saveData || !s.webgl) return "low";
  // Software rasterisers (GPU acceleration off) can't hold even a frame sequence at 60fps.
  if (/swiftshader|llvmpipe|basic render|software/i.test(s.renderer)) return "low";
  if (s.touch || s.cores < 4 || (s.memoryGb !== null && s.memoryGb < 4)) return "mid";
  return "high";
}

// Browser-only: reads the signals once.
export function detectTier(): Tier {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  let webgl = false;
  let renderer = "";
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    if (gl) {
      webgl = true;
      const info = gl.getExtension("WEBGL_debug_renderer_info");
      renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
      gl.getExtension("WEBGL_lose_context")?.loseContext(); // free the probe context right away
    }
  } catch { /* no WebGL */ }
  return pickTier({
    reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
    saveData: nav.connection?.saveData === true,
    webgl,
    renderer,
    cores: nav.hardwareConcurrency || 4,
    memoryGb: nav.deviceMemory ?? null,
    touch: matchMedia("(pointer: coarse)").matches,
  });
}
