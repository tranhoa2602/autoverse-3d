"use client";

import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import { toggleFavorite } from "@/app/tai-khoan/actions";
import { useDict } from "./LocaleProvider";

// Heart toggle for a car. Signed out: goes to sign-in and back to this page.
export default function FavButton({ carId, saved, className = "" }: { carId: string; saved: boolean; className?: string }) {
  const t = useDict().acct;
  const router = useRouter();
  const [on, setOn] = useOptimistic(saved);
  const [, start] = useTransition();
  const click = (e: React.MouseEvent) => {
    e.preventDefault(); // may sit on top of a card link
    start(async () => {
      setOn(!on);
      const res = await toggleFavorite(carId);
      if (res === null) router.push(`/dang-nhap?next=${encodeURIComponent(location.pathname + location.search)}`) // keep ?sort=… etc.;
      else router.refresh();
    });
  };
  return (
    <button type="button" className={`fav-btn ${className}`} aria-pressed={on} aria-label={on ? t.unsaveCar : t.saveCar} title={on ? t.unsaveCar : t.saveCar} onClick={click}>
      {on ? <FavoriteRoundedIcon sx={{ fontSize: 20 }} aria-hidden /> : <FavoriteBorderRoundedIcon sx={{ fontSize: 20 }} aria-hidden />}
    </button>
  );
}
