import { notFound } from "next/navigation";
import CardRow from "@/components/CardRow";
import EpisodeList from "@/components/EpisodeList";
import WatchlistButton from "@/components/WatchlistButton";
import { getMedia } from "@/lib/anilist";
import { STATUS_LABELS, airedEpisodes, displayTitle, formatLabel, stripHtml } from "@/lib/format";
import type { CardMedia } from "@/lib/types";

export default async function AnimePage({ params }: { params: Promise<{ id: string }> }) {
  const media = await getMedia(Number((await params).id));
  if (!media) notFound();
  const links = (media.externalLinks ?? []).filter((l) => l.type === "STREAMING");
  const recos = (media.recommendations?.nodes ?? []).map((n) => n.mediaRecommendation).filter((m): m is CardMedia => Boolean(m));
  return (
    <>
      <section className="banner">
        {media.bannerImage ? <img className="bg" src={media.bannerImage} alt="" /> : null}
        <div className="veil" />
        <div className="inner">
          {media.coverImage?.extraLarge ? <img className="poster" src={media.coverImage.extraLarge} alt="" /> : null}
          <div>
            <h1>{displayTitle(media.title)}</h1>
            <p>{[media.averageScore && `${media.averageScore}/100`, formatLabel(media.format), media.seasonYear, media.status && STATUS_LABELS[media.status], media.studios?.nodes[0]?.name, ...(media.genres ?? []).slice(0, 3)].filter(Boolean).join(" · ")}</p>
          </div>
        </div>
      </section>
      <div className="actions">
        <WatchlistButton id={media.id} />
        {links.map((l) => <a key={l.url} className="btn btn-primary" href={l.url} target="_blank" rel="noopener noreferrer">Regarder sur {l.site}{l.language ? ` (${l.language})` : ""}</a>)}
      </div>
      {!links.length ? <p className="sub">Aucune plateforme officielle référencée pour ce titre.</p> : null}
      <p className="syn">{stripHtml(media.description)}</p>
      {media.trailer?.site === "youtube" ? <iframe className="frame" src={`https://www.youtube-nocookie.com/embed/${media.trailer.id}`} title="Bande-annonce" allow="fullscreen; encrypted-media" allowFullScreen /> : null}
      <EpisodeList id={media.id} total={Math.min(airedEpisodes(media.episodes, media.nextAiringEpisode), 2000)} />
      <CardRow title="Dans le même esprit" items={recos} />
    </>
  );
}
