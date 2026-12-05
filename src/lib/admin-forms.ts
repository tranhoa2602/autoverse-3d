// FormData -> plain objects for the zod schemas in validation.ts. Pure, so tests run without Next or a DB.
const str = (fd: FormData, k: string) => {
  const v = fd.get(k);
  return typeof v === "string" && v.trim() ? v.trim() : undefined;
};
// "961.000.000" or "961,000,000" -> 961000000; blank -> undefined so zod reports "required".
const int = (fd: FormData, k: string) => {
  const v = str(fd, k);
  return v == null ? undefined : Number(v.replace(/[.,\s]/g, ""));
};

export const CLEARABLE = ["modelUrl", "imageUrl", "imageCredit", "modelCredit"] as const;

export function carFromForm(fd: FormData) {
  return {
    make: str(fd, "make"), model: str(fd, "model"), year: int(fd, "year"), priceVnd: int(fd, "priceVnd"),
    mileageKm: int(fd, "mileageKm") ?? 0,
    bodyType: str(fd, "bodyType"), fuel: str(fd, "fuel"), transmission: str(fd, "transmission"),
    condition: str(fd, "condition"), status: str(fd, "status"),
    colors: (str(fd, "colors") ?? "").split(/[\s,]+/).filter(Boolean),
    ...Object.fromEntries(CLEARABLE.map((k) => [k, str(fd, k)])),
    description: str(fd, "description") ?? "",
  };
}

export const dealerFromForm = (fd: FormData) =>
  Object.fromEntries(["slug", "name", "phone", "email", "city"].map((k) => [k, str(fd, k)]));

export type FormState = { error?: string; fields?: Record<string, string[] | undefined>; saved?: boolean };
