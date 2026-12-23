import Link from "next/link";
import Image from "next/image";
import type { CardMedia } from "@/lib/types";
import { displayTitle, formatLabel } from "@/lib/format";

export default function PosterCard({ media }: { media: CardMedia }) {
  return (
    <Link href={`/anime/${media.id}`} className="card">
      <div className="thumb">
        {media.averageScore ? <span className="score">★ {media.averageScore}</span> : null}
        {media.coverImage?.extraLarge ? <Image src={media.coverImage.extraLarge} alt="" width={280} height={420} sizes="(max-width: 760px) 45vw, 160px" /> : null}
      </div>
      <h3>{displayTitle(media.title)}</h3>
      <div className="sub">{[formatLabel(media.format), media.seasonYear, media.episodes ? `${media.episodes} ép.` : null].filter(Boolean).join(" · ")}</div>
    </Link>
  );
}
