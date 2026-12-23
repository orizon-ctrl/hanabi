export type AniTitle = { romaji: string | null; english: string | null; native?: string | null };
export type CardMedia = {
  id: number; title: AniTitle; coverImage: { extraLarge: string | null; color: string | null } | null;
  averageScore: number | null; format: string | null; episodes: number | null; seasonYear: number | null; status: string | null;
};
export type Media = CardMedia & {
  description: string | null; bannerImage: string | null; genres: string[] | null;
  studios: { nodes: { name: string }[] } | null;
  nextAiringEpisode: { episode: number; airingAt: number } | null;
  trailer: { id: string; site: string } | null;
  externalLinks: { site: string; url: string; type: string; language: string | null }[] | null;
  recommendations: { nodes: { mediaRecommendation: CardMedia | null }[] } | null;
};
export type AiringSchedule = { episode: number; airingAt: number; media: (CardMedia & { isAdult: boolean }) | null };
