import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getCar } from "@/lib/cars";
import { localCarPhoto } from "@/lib/thumbs";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "AutoVerse 3D";

// Share card for Facebook/Zalo: the car photo with name and list price.
// The built-in font has no Vietnamese diacritics, so text stays Latin ("VND", not "₫").
export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const car = await getCar((await params).slug);
  // Satori decodes JPEG/PNG only, so a .webp photo falls back to the remote one.
  const local = car && localCarPhoto(car.slug);
  const photo = local && !local.endsWith(".webp")
    ? `data:image/${local.endsWith(".png") ? "png" : "jpeg"};base64,${(await readFile(path.join(process.cwd(), "public", local))).toString("base64")}`
    : car?.imageUrl ?? null;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0d0e12", color: "#fff" }}>
        {photo && <img src={photo} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />}
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,.85) 100%)" }} />
        <div style={{ position: "absolute", left: 56, right: 56, bottom: 48, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontSize: 30, color: "#ffb547", display: "flex" }}>AutoVerse 3D</div>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05, display: "flex" }}>{car ? `${car.make} ${car.model} ${car.year}` : "AutoVerse 3D"}</div>
          {car && <div style={{ fontSize: 40, display: "flex" }}>{`${Number(car.priceVnd).toLocaleString("en-US").replaceAll(",", ".")} VND`}</div>}
        </div>
      </div>
    ),
    size,
  );
}
