import { useEffect, useMemo, useState } from "react";
import {
  destinations,
  getDestination,
  type Category,
  type Destination,
} from "../data/destinations";
import { DestinationCard } from "../components/DestinationCard";
import { DestinationModal } from "../components/DestinationModal";
import { Reveal } from "../components/Reveal";
import {
  ArrowRight,
  Check,
  Compass,
  Heart,
  MapPin,
  Sparkle,
  Star,
  Sun,
  Users,
} from "../components/Icons";

const filters: Array<"Toutes" | Category> = ["Toutes", "Désert", "Culture", "Océan", "Ailleurs"];
const countryCount = new Set(destinations.map((destination) => destination.country)).size;

interface DestinationsProps {
  onPlan: (destination?: string) => void;
  onQuiz: () => void;
  focusId: string | null;
  onFocusHandled: () => void;
}

export function Destinations({ onPlan, onQuiz, focusId, onFocusHandled }: DestinationsProps) {
  const [filter, setFilter] = useState<"Toutes" | Category>("Toutes");
  const [active, setActive] = useState<Destination | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const stored = window.localStorage.getItem("odyssee:favorites");
      return stored ? (JSON.parse(stored) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("odyssee:favorites", JSON.stringify(favorites));
    } catch {
      /* local storage indisponible, on continue sans persistance */
    }
  }, [favorites]);

  useEffect(() => {
    if (!focusId) return;
    const destination = getDestination(focusId);
    if (destination) setActive(destination);
    onFocusHandled();
  }, [focusId, onFocusHandled]);

  const filtered = useMemo(
    () =>
      filter === "Toutes"
        ? destinations
        : destinations.filter((destination) => destination.categories.includes(filter)),
    [filter]
  );

  const toggleFavorite = (id: string) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  return (
    <main>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden border-b border-ink-900/10 bg-sand-100">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(226,168,98,0.3),transparent_68%)]"
        />
        <div className="container-page relative grid items-center gap-12 py-14 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
          <div>
            <p className="eyebrow text-clay-600">
              <span className="h-px w-8 bg-clay-400" aria-hidden="true" />
              Le carnet de routes · Édition 2026
            </p>
            <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,7.5vw,4.6rem)] leading-[0.96] tracking-[-0.035em] text-ink-900">
              Là où le soleil <em className="text-clay-500">nous mène.</em>
            </h1>
            <p className="mt-6 max-w-xl text-[14px] leading-relaxed text-ink-700 sm:text-[15px]">
              Six itinéraires, {countryCount === 2 ? "deux" : countryCount} pays, une même obsession : la lumière.
              Chaque voyage est une base modulable, que nous ajustons ensuite
              ensemble, à votre rythme et à votre budget.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-[11px] text-ink-500">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-clay-500" /> 6 itinéraires dessinés
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-clay-500" /> Groupes de 2 à 8
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 text-ochre-500" /> 4,9/5 sur 312 avis
              </span>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Désert", "Culture", "Océan"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-sand-400/70 bg-sand-50/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-700"
                >
                  {tag}
                </span>
              ))}
              <span className="rounded-full bg-clay-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-clay-600">
                Sur mesure
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-clay-400/25 sm:h-80 sm:w-80"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ochre-400/20 blur-2xl sm:h-64 sm:w-64"
            />
            <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
              <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-sand-300/80 bg-sand-50 p-1.5 shadow-[0_25px_50px_-32px_rgba(42,29,21,0.55)]">
                <img
                  src="https://images.pexels.com/photos/15848441/pexels-photo-15848441.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=900"
                  alt="Dunes du Sahara et caravane au coucher du soleil"
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-[1.2rem] object-cover"
                />
              </div>
              <div className="mb-6 overflow-hidden rounded-[1.5rem] border border-sand-300/80 bg-sand-50 p-1.5 shadow-[0_25px_50px_-32px_rgba(42,29,21,0.55)]">
                <img
                  src="https://images.pexels.com/photos/6173322/pexels-photo-6173322.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=900"
                  alt="Montgolfières au lever du soleil en Cappadoce"
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-[1.2rem] object-cover"
                />
              </div>
            </div>
            <div className="relative -mt-3 mx-auto flex w-fit items-center gap-3 rounded-2xl border border-sand-200 bg-sand-50/95 px-4 py-3 shadow-[0_20px_45px_-25px_rgba(42,29,21,0.5)] backdrop-blur">
              <Sun className="h-5 w-5 text-clay-500" />
              <div>
                <p className="font-display text-lg leading-none text-ink-900">{countryCount} pays</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-ink-500">
                  Une seule évidence : partir
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- LISTE ---------------- */}
      <section className="py-12 sm:py-16">
        <div className="container-page">
          <div className="flex flex-col gap-5 border-b border-ink-900/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow text-clay-600">
                <Sparkle className="h-3.5 w-3.5" />
                À composer selon vos envies
              </p>
              <h2 className="mt-2 font-display text-[1.8rem] leading-tight tracking-[-0.02em] text-ink-900 sm:text-[2.2rem]">
                Nos itinéraires
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="flex items-center gap-1.5 text-[10.5px] text-ink-500">
                <Sun className="h-3.5 w-3.5 text-ochre-500" />
                Carnets ouverts toute l'année
              </span>
              <span className="hidden h-4 w-px bg-ink-900/15 sm:block" aria-hidden="true" />
              <span className="flex items-center gap-1.5 text-[11px] text-ink-500">
                <Heart className={`h-3.5 w-3.5 ${favorites.length ? "fill-clay-500 text-clay-500" : ""}`} />
                {favorites.length === 0
                  ? "Vos coups de cœur"
                  : `${favorites.length} coup${favorites.length > 1 ? "s" : ""} de cœur`}
              </span>
              {favorites.length > 0 && (
                <button
                  onClick={() => setFavorites([])}
                  className="text-[10px] font-medium text-ink-500 underline decoration-ink-300 underline-offset-4 transition hover:text-clay-600"
                >
                  Tout effacer
                </button>
              )}
            </div>
          </div>

          <div className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
            {filters.map((item) => {
              const count =
                item === "Toutes"
                  ? destinations.length
                  : destinations.filter((destination) => destination.categories.includes(item)).length;
              const activeFilter = filter === item;
              return (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  aria-pressed={activeFilter}
                  className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[11.5px] font-semibold transition-all duration-300 ${
                    activeFilter
                      ? "border-clay-500 bg-clay-500 text-sand-50 shadow-[0_10px_24px_-16px_rgba(135,57,31,0.9)]"
                      : "border-sand-300/90 bg-sand-50 text-ink-700 hover:border-clay-400 hover:text-clay-600"
                  }`}
                >
                  {item}
                  <span
                    className={`grid h-4 min-w-4 place-items-center rounded-full px-1 text-[8.5px] ${
                      activeFilter ? "bg-sand-50/20 text-sand-50" : "bg-sand-200/80 text-ink-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-ink-500">
            <p>
              {filtered.length} itinéraire{filtered.length > 1 ? "s" : ""}
              {filter !== "Toutes" ? ` · ${filter}` : " · tous nos univers"}
            </p>
            <p className="hidden items-center gap-1.5 sm:flex">
              Cliquez sur une carte pour lire le fil du voyage
              <ArrowRight className="h-3 w-3" />
            </p>
          </div>

          <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((destination, index) => (
              <Reveal key={destination.id} delay={Math.min(index * 70, 280)}>
                <DestinationCard
                  destination={destination}
                  onOpen={() => setActive(destination)}
                  isFavorite={favorites.includes(destination.id)}
                  onToggleFavorite={() => toggleFavorite(destination.id)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SUR MESURE ---------------- */}
      <section className="pb-16 sm:pb-20">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.9rem] bg-night-950 px-6 py-10 text-sand-50 sm:px-10 sm:py-12 lg:px-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-32 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(185,90,54,0.45),transparent_68%)]"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-32 right-10 h-64 w-64 rounded-full border border-sand-100/10 sm:h-80 sm:w-80"
              />
              <div className="relative grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                <div>
                  <p className="eyebrow text-ochre-300">
                    <Compass className="h-4 w-4" />
                    La destination qui n'est pas sur la carte
                  </p>
                  <h2 className="mt-4 max-w-xl font-display text-[clamp(1.9rem,4.4vw,2.8rem)] leading-[1.05] tracking-[-0.025em]">
                    Et si la vôtre n'existait <em className="text-ochre-300">pas encore</em> ?
                  </h2>
                  <p className="mt-4 max-w-lg text-[13px] leading-relaxed text-sand-100/65">
                    Un mariage en Toscane, un anniversaire dans le désert, un
                    voyage en famille sans stress : racontez-nous. Nous partons
                    de votre histoire, pas d'un catalogue.
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                    {["Itinéraire modulable", "Conseiller dédié", "Budget maîtrisé"].map((item) => (
                      <li key={item} className="flex items-center gap-1.5 text-[11px] text-sand-100/75">
                        <Check className="h-3.5 w-3.5 text-ochre-300" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col lg:items-stretch">
                  <button
                    onClick={() => onPlan()}
                    className="group flex items-center justify-center gap-2 rounded-full bg-sand-50 px-5 py-3.5 text-[12.5px] font-semibold text-ink-900 transition hover:bg-ochre-300"
                  >
                    Dessiner mon voyage
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <button
                    onClick={onQuiz}
                    className="flex items-center justify-center gap-2 rounded-full border border-sand-50/25 px-5 py-3.5 text-[12.5px] font-semibold text-sand-50 transition hover:border-sand-50/60 hover:bg-sand-50/10"
                  >
                    <Compass className="h-4 w-4" />
                    Interroger le Compas
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 border-t border-ink-900/10 pt-8 sm:grid-cols-3">
            {[
              {
                title: "Un seul interlocuteur",
                text: "De la première idée au retour, la même personne vous accompagne.",
                Icon: Users,
              },
              {
                title: "Des adresses choisies",
                text: "Testées sur place, jamais choisies au hasard d'un moteur de recherche.",
                Icon: MapPin,
              },
              {
                title: "Le temps de respirer",
                text: "Deux à trois étapes maximum. Le reste du séjour vous appartient.",
                Icon: Sun,
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sand-100 text-clay-600">
                  <item.Icon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-[15px] leading-tight text-ink-900">{item.title}</h3>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-ink-500">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {active && (
        <DestinationModal
          destination={active}
          onClose={() => setActive(null)}
          onRequest={onPlan}
        />
      )}
    </main>
  );
}
