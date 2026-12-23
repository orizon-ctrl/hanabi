import type { AiringSchedule, CardMedia, Media } from "./types";

const CARD = `id title { romaji english } coverImage { extraLarge color } averageScore format episodes seasonYear status`;

async function request<T>(query: string, variables: Record<string, unknown> = {}, revalidate = 3600): Promise<T> {
  const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`AniList ${res.status}`);
  return (await res.json()).data as T;
}

type P = { Page: { media: CardMedia[] } };
const list = async (args: string, vars = {}, decl = "") =>
  (await request<P>(`query ${decl} { Page(perPage: 24) { media(type: ANIME, isAdult: false, ${args}) { ${CARD} } } }`, vars)).Page.media;

export const getTrending = () => list("sort: TRENDING_DESC");
export const getPopular = () => list("sort: POPULARITY_DESC");
export const getTopRated = () => list("sort: SCORE_DESC");
export const searchAnime = (q: string) => list("search: $q", { q }, "($q: String)");
export const getByIds = (ids: number[]) => list("id_in: $ids", { ids }, "($ids: [Int])");

export async function getSchedule() {
  const now = Math.floor(Date.now() / 1000);
  const data = await request<{ Page: { airingSchedules: AiringSchedule[] } }>(
    `query ($from: Int, $to: Int) { Page(perPage: 50) { airingSchedules(airingAt_greater: $from, airingAt_lesser: $to, sort: TIME) { episode airingAt media { isAdult ${CARD} } } } }`,
    { from: now - 86400, to: now + 518400 }, 1800);
  return data.Page.airingSchedules.filter((s) => s.media && !s.media.isAdult);
}

export async function getMedia(id: number): Promise<Media | null> {
  if (!Number.isInteger(id) || id <= 0) return null;
  try {
    const data = await request<{ Media: Media | null }>(
      `query ($id: Int) { Media(id: $id, type: ANIME, isAdult: false) { ${CARD} description bannerImage genres
        studios(isMain: true) { nodes { name } } nextAiringEpisode { episode airingAt }
        trailer { id site } externalLinks { site url type language }
        recommendations(sort: RATING_DESC, perPage: 6) { nodes { mediaRecommendation { ${CARD} } } } } }`,
      { id }, 21600);
    return data.Media;
  } catch {
    return null;
  }
}
