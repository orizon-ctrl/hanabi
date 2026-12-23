"use client";
import { useEffect, useState } from "react";
import { readNumbers, toggleNumber } from "@/lib/watchlist";

export default function EpisodeList({ id, total }: { id: number; total: number }) {
  const key = `hanabi_seen_${id}`;
  const [seen, setSeen] = useState<number[]>([]);
  useEffect(() => setSeen(readNumbers(key)), [key]);
  if (total < 1) return null;
  return (
    <section className="row">
      <div className="row-head"><h2>Mes épisodes vus</h2><small>{seen.length} / {total}</small></div>
      <div className="eps">
        {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
          <button key={n} data-on={seen.includes(n)} aria-pressed={seen.includes(n)} onClick={() => setSeen(toggleNumber(n, key))}>{n}</button>
        ))}
      </div>
    </section>
  );
}
