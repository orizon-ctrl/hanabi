import type { AniTitle } from "./types";
export const displayTitle = (t?: AniTitle | null) => t?.english || t?.romaji || t?.native || "Sans titre";
const FORMATS: Record<string, string> = { TV: "Série", TV_SHORT: "Format court", MOVIE: "Film", OVA: "OAV", ONA: "ONA", SPECIAL: "Spécial", MUSIC: "Clip" };
export const formatLabel = (f?: string | null) => (f ? FORMATS[f] ?? f : "");
export const STATUS_LABELS: Record<string, string> = { RELEASING: "en cours", FINISHED: "terminé", NOT_YET_RELEASED: "à venir", CANCELLED: "annulé", HIATUS: "en pause" };
export const stripHtml = (h?: string | null) => (h ?? "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/\n{3,}/g, "\n\n").trim();
export const airedEpisodes = (episodes: number | null, next?: { episode: number } | null) => (next ? next.episode - 1 : episodes ?? 0);
