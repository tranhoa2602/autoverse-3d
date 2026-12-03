import { notFound } from "next/navigation";
import FrameRenderer from "./FrameRenderer";

// Dev-only tool: open /dev/frames under `npm run dev` to (re)render the hero turntable frames.
// ?from=N resumes an interrupted run.
export default async function FramesPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const from = Math.max(0, Math.floor(Number((await searchParams).from) || 0));
  return <FrameRenderer from={from} />;
}
