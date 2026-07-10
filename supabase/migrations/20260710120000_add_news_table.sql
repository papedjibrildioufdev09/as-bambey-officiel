-- News / Actualités table
CREATE TYPE public.news_category AS ENUM ('Match', 'Club', 'Mercato', 'Communauté', 'Événement');

CREATE TABLE IF NOT EXISTS public.news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  category news_category NOT NULL DEFAULT 'Club',
  image_url TEXT,
  pinned BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;

CREATE POLICY "News public read" ON public.news FOR SELECT USING (true);
CREATE POLICY "Staff manage news" ON public.news FOR ALL TO authenticated
  USING (public.is_staff(auth.uid())) WITH CHECK (public.is_staff(auth.uid()));

-- Insérer les actualités initiales
INSERT INTO public.news (title, content, date, category, pinned) VALUES
  ('Fin de saison 2025/2026 : AS Bambey termine 8ème', 'L''AS Bambey a terminé la saison 2025/2026 de Ligue 2 à la 8ème place avec 34 points (7 victoires, 13 nuls, 5 défaites). Un bilan honorable pour le club de Bambey qui continue sa progression.', '2026-06-10', 'Club', true),
  ('Dernier match : défaite 0-2 face à Thiès FC', 'L''AS Bambey s''est inclinée 0-2 en déplacement face à Thiès FC le 3 juin 2026.', '2026-06-03', 'Match', false),
  ('Nouvelle application mobile AS BAMBEY 2.1 disponible !', 'La nouvelle version de l''application mobile AS BAMBEY est disponible ! Téléchargez-la pour suivre toute l''actualité du club.', '2026-05-10', 'Club', false),
  ('Match nul 0-0 face à Amitie FC', 'L''AS Bambey a obtenu un match nul 0-0 en déplacement face à Amitie FC le 31 janvier 2026.', '2026-01-31', 'Match', false),
  ('Bienvenue à Victor Mendy dans l''effectif !', 'Le jeune ailier gauche Victor Mendy (17 ans) rejoint officiellement l''effectif de l''AS Bambey.', '2026-01-15', 'Mercato', false),
  ('AS Bambey recrute Bubacar Sanneh', 'Le défenseur gambien Bubacar Sanneh rejoint l''AS Bambey pour renforcer la ligne arrière.', '2026-01-10', 'Mercato', false),
  ('AS Bambey 1-1 Dakar Université Club : match d'ouverture', 'Pour le match d''ouverture de la saison, l''AS Bambey a tenu en échec Dakar Université Club 1-1 au Stade Municipal de Bambey.', '2025-11-02', 'Match', false);
