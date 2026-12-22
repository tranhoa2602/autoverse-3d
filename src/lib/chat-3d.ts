// The AI sometimes promises a 3D view for a car that only has a photo. Drops those sentences;
// "3D"/"360" is written the same in all eight site languages.
export function dropPromised3d(reply: string): string {
  const kept = reply.split(/(?<=[.!?]\s|[。！？]|\n)/).filter((s) => !/3D|360/i.test(s)).join("").trim();
  return kept || reply;
}
