import modelCredits from "./model-credits.json" with { type: "json" };
import modelLicenses from "./model-licenses.json" with { type: "json" };

// Bundled model path -> credit of its CC BY author. A bundled file that is not here may not be used commercially.
export const LICENSED_MODELS: Record<string, string> = {
  ...modelLicenses,
  ...Object.fromEntries(Object.entries(modelCredits).map(([slug, credit]) => [`/models/${slug}.glb`, credit])),
};

type Model = { modelUrl: string | null; modelCredit: string | null };

// The model fields a car should have, or null when it is already right. Uploads and external URLs are the admin's own.
export function licenseFix({ modelUrl, modelCredit }: Model): Model | null {
  if (!modelUrl?.startsWith("/models/")) return null;
  const credit = LICENSED_MODELS[modelUrl];
  if (!credit) return { modelUrl: null, modelCredit: null };
  return modelCredit === credit ? null : { modelUrl, modelCredit: credit };
}
