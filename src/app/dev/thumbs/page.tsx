import { notFound } from "next/navigation";
import ThumbRenderer from "./ThumbRenderer";
import { listModelCars } from "@/lib/cars";

export const dynamic = "force-dynamic";

// Dev-only tool: open /dev/thumbs under `npm run dev` to (re)render every card thumbnail from its 3D model.
export default async function ThumbsPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  const cars = await listModelCars(500);
  return <ThumbRenderer cars={cars.map((c) => ({ slug: c.slug, color: c.colors[0], modelUrl: c.modelUrl! }))} />;
}
