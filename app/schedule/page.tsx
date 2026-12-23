import PosterCard from "@/components/PosterCard";
import { getSchedule } from "@/lib/anilist";

export const revalidate = 1800;

export default async function Schedule() {
  const items = await getSchedule().catch(() => []);
  return (
    <section className="row">
      <div className="row-head"><h2>Sorties de la semaine</h2><small>heure de Paris</small></div>
      {items.length ? (
        <div className="grid">
          {items.map((s) => (
            <div key={`${s.media!.id}-${s.episode}`}>
              <PosterCard media={s.media!} />
              <div className="when">ép. {s.episode} · {new Date(s.airingAt * 1000).toLocaleString("fr-FR", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit" })}</div>
            </div>
          ))}
        </div>
      ) : <p className="msg">Planning indisponible.</p>}
    </section>
  );
}
