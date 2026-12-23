import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: { default: "Hanabi, compagnon anime", template: "%s · Hanabi" },
  description: "Tendances, planning des sorties, suivi des épisodes et liens vers les plateformes officielles.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr"><body><div className="wrap">
      <Nav />
      <main>{children}</main>
      <footer>Données : <a href="https://anilist.co">AniList</a>. Les épisodes se regardent sur les plateformes officielles.</footer>
    </div></body></html>
  );
}
