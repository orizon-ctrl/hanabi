import CardRow from "@/components/CardRow";
import { searchAnime } from "@/lib/anilist";

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const term = ((await searchParams).q ?? "").trim();
  const results = term ? await searchAnime(term).catch(() => []) : [];
  return results.length
    ? <CardRow title={`Résultats pour « ${term} »`} items={results} />
    : <p className="msg">{term ? "Aucun résultat." : "Tape un titre dans la barre de recherche."}</p>;
}
