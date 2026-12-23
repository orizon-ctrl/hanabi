import Link from "next/link";
import CardRow from "@/components/CardRow";
import { getPopular, getTopRated, getTrending } from "@/lib/anilist";
import { displayTitle } from "@/lib/format";

export const revalidate = 1800;

export default async function Home() {
  const [trending, popular, top] = await Promise.all([getTrending().catch(() => []), getPopular().catch(() => []), getTopRated().catch(() => [])]);
  const f = trending[0];
  return (
    <>
      {f ? (
        <section className="hero">
          {f.coverImage?.extraLarge ? <img src={f.coverImage.extraLarge} alt="" /> : null}
          <div className="veil" />
          <div className="inner">
            <h1>{displayTitle(f.title)}</h1>
            <Link href={`/anime/${f.id}`} className="btn btn-primary">Voir la fiche</Link>
          </div>
        </section>
      ) : <p className="msg">Catalogue indisponible. Recharge la page dans un instant.</p>}
      <CardRow title="Tendances" items={trending} />
      <CardRow title="Les plus vus" items={popular} />
      <CardRow title="Mieux notés" items={top} />
    </>
  );
}
