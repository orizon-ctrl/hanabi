"use client";
import { useEffect, useState } from "react";
import PosterCard from "@/components/PosterCard";
import { readNumbers } from "@/lib/watchlist";
import type { CardMedia } from "@/lib/types";

export default function ListPage() {
  const [items, setItems] = useState<CardMedia[]>([]);
  const [msg, setMsg] = useState("Chargement…");
  useEffect(() => {
    const ids = readNumbers();
    const empty = "Ta liste est vide. Ouvre un anime et clique sur « + ma liste ».";
    if (!ids.length) return setMsg(empty);
    fetch(`/api/media?ids=${ids.join(",")}`)
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((d) => { setItems(d.media); setMsg(d.media.length ? "" : empty); })
      .catch(() => setMsg("Impossible de charger ta liste. Recharge la page."));
  }, []);
  return (
    <section className="row">
      <div className="row-head"><h2>Ma liste</h2><small>stockée sur cet appareil</small></div>
      {msg ? <p className="msg">{msg}</p> : <div className="grid">{items.map((m) => <PosterCard key={m.id} media={m} />)}</div>}
    </section>
  );
}
