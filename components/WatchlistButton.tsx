"use client";
import { useEffect, useState } from "react";
import { readNumbers, toggleNumber } from "@/lib/watchlist";

export default function WatchlistButton({ id }: { id: number }) {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(readNumbers().includes(id)), [id]);
  return (
    <button className={`btn ${on ? "btn-active" : ""}`} onClick={() => setOn(toggleNumber(id).includes(id))}>
      {on ? "✓ dans ma liste" : "+ ma liste"}
    </button>
  );
}
