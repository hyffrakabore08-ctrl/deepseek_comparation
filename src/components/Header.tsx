import { useEffect, useState } from "react";
import { ArrowUpRight, Close, Menu, Phone, Sun, Logo } from "./Icons";

interface HeaderProps {
  route: string;
  navigate: (path: string) => void;
  goCompass: () => void;
  onPlan: (destination?: string) => void;
}

const navItems = [
  { label: "Accueil", path: "/" },
  { label: "Destinations", path: "/destinations" },
  { label: "Le Compas", path: "__compass" },
  { label: "Contact", path: "/contact" },
];

export function Header({ route, navigate, goCompass, onPlan }: HeaderProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [route]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleNav = (path: string) => {
    setOpen(false);
    if (path === "__compass") {
      goCompass();
      return;
    }
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ink-900/10 bg-sand-50/92 backdrop-blur-md">
      <div className="bg-night-950 text-sand-200">
        <div className="container-page flex items-center justify-center gap-5 py-2 text-center sm:justify-between sm:text-left">
          <p className="flex items-center gap-2 text-[10px] font-medium tracking-[0.14em] uppercase sm:text-[10.5px]">
            <Sun className="h-3.5 w-3.5 shrink-0 text-ochre-400" />
            <span>
              Prochaine échappée accompagnée : Merzouga, du 12 au 16 octobre
            </span>
          </p>
          <button
            onClick={() => onPlan("Merzouga")}
            className="hidden items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-ochre-300 transition hover:text-sand-50 md:flex"
          >
            Réserver ma place
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="container-page flex h-[74px] items-center justify-between gap-6">
        <button
          onClick={() => handleNav("/")}
          className="group flex shrink-0 items-center gap-3 text-left"
          aria-label="Odyssée — Retour à l'accueil"
        >
          <Logo className="h-10 w-9 text-clay-600 transition-colors duration-300 group-hover:text-clay-500" />
          <span className="block">
            <span className="block font-display text-[27px] leading-none tracking-[-0.03em] text-ink-900">
              Odyssée
            </span>
            <span className="mt-1.5 block text-[7.5px] font-bold uppercase tracking-[0.3em] text-ink-500">
              Voyages sur mesure
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {navItems.map((item) => {
            const active =
              item.path === "__compass"
                ? false
                : route === item.path || (route === "/destinations" && item.path === "/destinations");
            return (
              <button
                key={item.label}
                onClick={() => handleNav(item.path)}
                className={`group relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  active ? "text-clay-600" : "text-ink-700 hover:text-clay-600"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-clay-500 transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="tel:+33184802210"
            className="hidden items-center gap-2 text-[12.5px] font-medium text-ink-700 transition hover:text-clay-600 xl:flex"
          >
            <Phone className="h-4 w-4" />
            01 84 80 22 10
          </a>
          <button
            onClick={() => onPlan()}
            className="group hidden items-center gap-2 rounded-full bg-clay-500 px-5 py-3 text-[12.5px] font-semibold text-sand-50 shadow-[0_8px_24px_-12px_rgba(135,57,31,0.7)] transition-all duration-300 hover:bg-clay-600 hover:shadow-[0_12px_28px_-12px_rgba(135,57,31,0.8)] sm:flex"
          >
            Imaginer mon voyage
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <button
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink-900/15 text-ink-900 transition hover:bg-sand-100 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="menu-mobile"
          className="absolute inset-x-0 top-full max-h-[calc(100vh-110px)] overflow-y-auto border-b border-ink-900/10 bg-sand-50 shadow-[0_24px_60px_-30px_rgba(42,29,21,0.5)] lg:hidden"
        >
          <div className="container-page pb-7 pt-3">
            <nav className="flex flex-col" aria-label="Navigation mobile">
              {navItems.map((item, index) => (
                <button
                  key={item.label}
                  onClick={() => handleNav(item.path)}
                  className="group flex items-center justify-between border-b border-ink-900/10 py-4 text-left"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="text-[10px] font-semibold tracking-[0.15em] text-ochre-600">
                      0{index + 1}
                    </span>
                    <span className="font-display text-2xl text-ink-900 transition-colors group-hover:text-clay-600">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              ))}
            </nav>
            <button
              onClick={() => {
                setOpen(false);
                onPlan();
              }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-clay-500 px-5 py-3.5 text-sm font-semibold text-sand-50 transition hover:bg-clay-600"
            >
              Imaginer mon voyage
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-ink-500">
              <a href="tel:+33184802210" className="flex items-center gap-1.5 hover:text-clay-600">
                <Phone className="h-3.5 w-3.5" /> 01 84 80 22 10
              </a>
              <span>Mar — Sam · 9h30 — 18h30</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
