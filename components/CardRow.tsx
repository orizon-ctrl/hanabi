import type { CardMedia } from "@/lib/types";
import PosterCard from "./PosterCard";

export default function CardRow({ title, items }: { title: string; items: CardMedia[] }) {
  if (!items.length) return null;
  return (
    <section className="row">
      <div className="row-head"><h2>{title}</h2></div>
      <div className="grid">{items.map((m) => <PosterCard key={m.id} media={m} />)}</div>
    </section>
  );
}
