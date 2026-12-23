"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const [term, setTerm] = useState("");
  useEffect(() => { if (!pathname.startsWith("/search")) setTerm(""); }, [pathname]);
  useEffect(() => {
    if (!term.trim()) return;
    const t = setTimeout(() => router.push(`/search?q=${encodeURIComponent(term.trim())}`), 450);
    return () => clearTimeout(t);
  }, [term, router]);
  return (
    <nav>
      <Link href="/" className="logo">hanabi<b>.</b></Link>
      <div className="navlinks">
        {[["/", "Accueil"], ["/schedule", "Planning"], ["/list", "Ma liste"]].map(([h, l]) => (
          <Link key={h} href={h} data-active={pathname === h}>{l}</Link>
        ))}
      </div>
      <div className="search">
        <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Rechercher un anime" aria-label="Rechercher un anime" />
      </div>
    </nav>
  );
}
