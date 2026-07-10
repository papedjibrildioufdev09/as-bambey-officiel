import { Link, useLocation } from "@tanstack/react-router";
import { Home, Trophy, MessageSquare, Heart, Calendar, User, Menu, X, Shield, LogOut, Users, Globe, Newspaper } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { to: "/", label: "Accueil", icon: Home },
  { to: "/matchs", label: "Matchs", icon: Calendar },
  { to: "/classement", label: "Classement", icon: Trophy },
  { to: "/effectif", label: "Effectif", icon: Users },
  { to: "/actualites", label: "Actualités", icon: Newspaper },
  { to: "/sofascore", label: "SofaScore", icon: Globe },
  { to: "/discussion", label: "Discussion", icon: MessageSquare },
  { to: "/dons", label: "Dons", icon: Heart },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const { user, isStaff, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={logo} alt="AS BAMBEY" className="h-10 w-10 object-contain" />
          <div className="leading-tight">
            <div className="font-display text-xl tracking-wide text-primary">AS BAMBEY</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Officiel</div>
          </div>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {links.map(l => {
            const active = loc.pathname === l.to;
            return (
              <Link key={l.to} to={l.to} className={`rounded-md px-3 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${active ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:bg-muted hover:text-foreground"}`}>
                {l.label}
              </Link>
            );
          })}
          {isStaff && (
            <Link to="/admin" className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold uppercase tracking-wide ${loc.pathname.startsWith("/admin") ? "bg-accent text-accent-foreground" : "text-foreground/70 hover:bg-muted"}`}>
              <Shield className="h-4 w-4" /> Admin
            </Link>
          )}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {user ? (
            <>
              <Link to="/profil"><Button variant="ghost" size="sm"><User className="mr-1 h-4 w-4" />Profil</Button></Link>
              <Button variant="outline" size="sm" onClick={signOut}><LogOut className="h-4 w-4" /></Button>
            </>
          ) : (
            <Link to="/auth"><Button size="sm">Connexion</Button></Link>
          )}
        </div>
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          {user ? (
            <Link to="/profil" aria-label="Profil"><Button variant="ghost" size="icon"><User className="h-4 w-4" /></Button></Link>
          ) : (
            <Link to="/auth"><Button size="sm">Connexion</Button></Link>
          )}
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="p-2">{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="flex flex-col p-2">
            {links.map(l => {
              const Icon = l.icon;
              const active = loc.pathname === l.to;
              return (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-md px-3 py-3 text-sm font-semibold uppercase ${active ? "bg-primary text-primary-foreground" : "text-foreground/80"}`}>
                  <Icon className="h-4 w-4" /> {l.label}
                </Link>
              );
            })}
            {isStaff && <Link to="/admin" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-md px-3 py-3 text-sm font-semibold uppercase text-foreground/80"><Shield className="h-4 w-4" /> Admin</Link>}
            <div className="mt-2 border-t border-border pt-2">
              {user ? (
                <>
                  <Link to="/profil" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-md px-3 py-3 text-sm"><User className="h-4 w-4" /> Mon profil</Link>
                  <button onClick={() => { signOut(); setOpen(false); }} className="flex w-full items-center gap-3 rounded-md px-3 py-3 text-sm text-destructive"><LogOut className="h-4 w-4" /> Se déconnecter</button>
                </>
              ) : (
                <Link to="/auth" onClick={() => setOpen(false)} className="block rounded-md bg-primary px-3 py-3 text-center text-sm font-semibold text-primary-foreground">Se connecter</Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
