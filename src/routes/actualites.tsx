import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Newspaper, Star } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useState } from "react";
import { Layout } from "@/components/Layout";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/actualites")({
  component: NewsPage,
  head: () => ({ meta: [ { title: "Actualités — AS BAMBEY" }, { name: "description", content: "Toute l'actualité de l'AS BAMBEY : matchs, mercato, club et communauté." } ] }),
});

const FALLBACK_NEWS = [
  { id: "fb1", title: "Fin de saison 2025/2026 : AS Bambey termine 8ème", content: "L'AS Bambey a terminé la saison 2025/2026 de Ligue 2 à la 8ème place avec 34 points (7 victoires, 13 nuls, 5 défaites). Un bilan honorable pour le club.", date: "2026-06-10", category: "Club", pinned: true },
  { id: "fb2", title: "Dernier match : défaite 0-2 face à Thiès FC", content: "L'AS Bambey s'est inclinée 0-2 en déplacement face à Thiès FC le 3 juin 2026.", date: "2026-06-03", category: "Match", pinned: false },
  { id: "fb3", title: "Nouvelle application mobile AS BAMBEY 2.1 disponible !", content: "La nouvelle version de l'application mobile AS BAMBEY est disponible ! Téléchargez-la pour suivre toute l'actualité du club.", date: "2026-05-10", category: "Club", pinned: false },
  { id: "fb4", title: "Match nul 0-0 face à Amitie FC", content: "L'AS Bambey a obtenu un match nul 0-0 en déplacement face à Amitie FC le 31 janvier 2026.", date: "2026-01-31", category: "Match", pinned: false },
  { id: "fb5", title: "Bienvenue à Victor Mendy dans l'effectif !", content: "Le jeune ailier gauche Victor Mendy (17 ans) rejoint officiellement l'effectif de l'AS Bambey.", date: "2026-01-15", category: "Mercato", pinned: false },
  { id: "fb6", title: "AS Bambey recrute Bubacar Sanneh", content: "Le défenseur gambien Bubacar Sanneh rejoint l'AS Bambey pour renforcer la ligne arrière.", date: "2026-01-10", category: "Mercato", pinned: false },
  { id: "fb7", title: "AS Bambey 1-1 Dakar Université Club : match d'ouverture", content: "Pour le match d'ouverture de la saison, l'AS Bambey a tenu en échec Dakar Université Club 1-1 au Stade Municipal de Bambey.", date: "2025-11-02", category: "Match", pinned: false },
];

const CATEGORIES = ["Tout", "Match", "Club", "Mercato", "Communauté", "Événement"] as const;
const CATEGORY_COLORS: Record<string, string> = {
  Match: "bg-red-50 text-red-700", Club: "bg-blue-50 text-blue-700",
  Mercato: "bg-green-50 text-green-700", Communauté: "bg-teal-50 text-teal-700",
  Événement: "bg-amber-50 text-amber-700",
};

function NewsPage() {
  const [filter, setFilter] = useState("Tout");
  const { data: newsData } = useQuery({
    queryKey: ["news"],
    queryFn: async () => { const { data } = await supabase.from("news").select("*").order("date", { ascending: false }); return data ?? []; },
  });
  const articles = (newsData && newsData.length > 0) ? newsData : FALLBACK_NEWS;
  const filtered = filter === "Tout" ? articles : articles.filter((a: any) => a.category === filter);
  return (
    <Layout>
      <section className="border-b border-border bg-gradient-hero py-12 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="flex items-center gap-3 font-display text-5xl tracking-wide md:text-6xl"><Newspaper className="h-12 w-12" />Actualités</h1>
          <p className="mt-2 text-white/70">{filtered.length} article{filtered.length > 1 ? "s" : ""}{(!newsData || newsData.length === 0) && " · données club"}</p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map(cat => {
            const active = filter === cat;
            return <button key={cat} onClick={() => setFilter(cat)} className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all ${active ? "bg-primary text-primary-foreground shadow-elegant" : "bg-muted text-muted-foreground hover:bg-muted/70"}`}>{cat}</button>;
          })}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article: any) => {
            const colorClasses = CATEGORY_COLORS[article.category] || "bg-gray-50 text-gray-700";
            return (
              <div key={article.id} className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-elegant hover-lift">
                {article.pinned && <div className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-700"><Star className="h-2.5 w-2.5 fill-amber-500 text-amber-500" />Épinglé</div>}
                <div className="p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${colorClasses}`}>{article.category}</span>
                    <span className="text-[10px] text-muted-foreground">{format(new Date(article.date), "d MMM yyyy", { locale: fr })}</span>
                  </div>
                  <h3 className="font-display text-xl tracking-wide text-foreground group-hover:text-primary transition-colors line-clamp-2">{article.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-3 leading-relaxed">{article.content}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
