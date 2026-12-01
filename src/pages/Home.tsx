import { destinations } from "../data/destinations";
import { DestinationCard } from "../components/DestinationCard";
import { Quiz } from "../components/Quiz";
import { Reveal } from "../components/Reveal";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  MapPin,
  Quote,
  Sparkle,
  Star,
  Sun,
} from "../components/Icons";

interface HomeProps {
  navigate: (path: string) => void;
  onPlan: (destination?: string) => void;
  onDiscover: (destinationId: string) => void;
}

const featured = destinations.filter((destination) => destination.featured);

const marqueeItems = [
  "Merzouga",
  "Marrakech",
  "Cappadoce",
  "Essaouira",
  "Aït-Ben-Haddou",
  "Désert d'Agafay",
];

const values = [
  {
    title: "Des itinéraires qui nous ressemblent",
    text: "Rien d'un catalogue. Chaque voyage est dessiné à la main, après une vraie conversation avec vous.",
  },
  {
    title: "L'humain, toujours d'abord",
    text: "Guides passionnés, familles hôtes, artisans : les rencontres qui rendent un voyage inoubliable.",
  },
  {
    title: "Le luxe de la lenteur",
    text: "Moins d'étapes, plus de temps. Une seule adresse par jour quand c'est possible, et le droit de ne rien faire.",
  },
  {
    title: "Partir sans laisser de trace",
    text: "Vols compensés, petites structures locales et une contribution à chaque départ pour notre fonds dans le désert.",
  },
];

const testimonials = [
  {
    quote:
      "Nous cherchions un voyage, nous avons trouvé une parenthèse. Le bivouac dans l'Erg Chebbi reste notre plus beau souvenir de couple.",
    name: "Camille & Théo",
    detail: "Merzouga · 5 jours",
    initials: "CT",
  },
  {
    quote:
      "Chaque détail avait été pensé, sans jamais nous donner l'impression d'être des touristes. Le riad, les rencontres, le rythme : tout était juste.",
    name: "Inès B.",
    detail: "Marrakech & l'Atlas · 6 jours",
    initials: "IB",
  },
  {
    quote:
      "Odyssée a transformé notre lune de miel en film. Aucun imprévu, et cette sensation rare de voyager vraiment à notre mesure.",
    name: "Sarah & Mehdi",
    detail: "Cappadoce · 5 jours",
    initials: "SM",
  },
];

export function Home({ navigate, onPlan, onDiscover }: HomeProps) {
  const scrollToCompass = () => {
    document.getElementById("compass")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-32 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(226,168,98,0.34),rgba(226,168,98,0.08)_52%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(185,90,54,0.14),transparent_70%)]"
        />

        <div className="container-page relative grid items-center gap-14 pb-16 pt-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <p className="eyebrow animate-fade text-clay-600">
              <span className="h-px w-8 bg-clay-400" aria-hidden="true" />
              Agence de voyage indépendante · Depuis 2013
            </p>

            <h1 className="mt-6 font-display text-[clamp(2.45rem,4.9vw,4.25rem)] leading-[0.99] tracking-[-0.035em] text-ink-900">
              <span className="block">
                Suivez la <em className="text-clay-500">lumière.</em>
              </span>
              <span className="mt-1.5 block">On s'occupe du reste.</span>
            </h1>

            <p className="mt-7 max-w-md text-[15px] leading-relaxed text-ink-700 sm:text-base">
              Des voyages dessinés à la main entre dunes ocre, médinas et ciels
              embrasés. Vous choisissez le frisson, nous traçons le chemin.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                onClick={() => navigate("/destinations")}
                className="group flex items-center justify-center gap-2.5 rounded-full bg-clay-500 px-6 py-4 text-sm font-semibold text-sand-50 shadow-[0_16px_34px_-18px_rgba(135,57,31,0.9)] transition-all duration-300 hover:bg-clay-600 hover:shadow-[0_20px_40px_-18px_rgba(135,57,31,0.9)]"
              >
                Explorer les destinations
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                onClick={scrollToCompass}
                className="group flex items-center justify-center gap-2.5 rounded-full border border-ink-900/20 px-6 py-4 text-sm font-semibold text-ink-900 transition-all duration-300 hover:border-clay-500 hover:bg-sand-100/70 hover:text-clay-600"
              >
                <Compass className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                Trouver ma destination
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2" aria-hidden="true">
                  {[
                    ["CL", "bg-ochre-400"],
                    ["MT", "bg-clay-500"],
                    ["SB", "bg-sand-400"],
                  ].map(([initials, color]) => (
                    <span
                      key={initials}
                      className={`grid h-8 w-8 place-items-center rounded-full ${color} border-2 border-sand-50 text-[9px] font-bold text-sand-50`}
                    >
                      {initials}
                    </span>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-ochre-600">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-3 w-3" />
                    ))}
                    <span className="ml-1 text-[11px] font-semibold text-ink-800">4,9/5</span>
                  </div>
                  <p className="mt-0.5 text-[10.5px] text-ink-500">
                    312 carnets signés cette année
                  </p>
                </div>
              </div>
              <span className="hidden h-8 w-px bg-ink-900/12 sm:block" aria-hidden="true" />
              <p className="text-[11px] leading-snug text-ink-500">
                Réponse en <span className="font-semibold text-ink-800">24 h</span>
                <br />
                sans engagement
              </p>
            </div>

            <dl className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-ink-900/10 pt-6">
              {[
                ["12 ans", "d'itinéraires dessinés"],
                ["4 200", "voyageurs accompagnés"],
                ["94 %", "nous recommandent"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-display text-[1.55rem] leading-none text-ink-900">{value}</dt>
                  <dd className="mt-1.5 text-[9.5px] leading-snug text-ink-500">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Arched hero image */}
          <div className="relative mx-auto mb-6 w-full max-w-[27rem] lg:mr-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-10 h-44 w-44 rounded-full border border-ochre-400/45 sm:-right-10 sm:h-56 sm:w-56"
            />
            <div
              aria-hidden="true"
              className="animate-slow-spin pointer-events-none absolute -right-2 -top-6 h-32 w-32 rounded-full border border-dashed border-clay-400/40 sm:-right-6 sm:h-40 sm:w-40"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-4 right-6 h-24 w-24 rounded-full bg-ochre-400/25 blur-2xl"
            />

            <div className="arch relative border border-sand-300/90 bg-sand-100/80 p-2 shadow-[0_40px_90px_-50px_rgba(42,29,21,0.65)]">
              <div className="arch relative overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/17877123/pexels-photo-17877123.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000&h=1250"
                  alt="Caravane de dromadaires sur les dunes dorées du Sahara au coucher du soleil"
                  className="aspect-[4/5] w-full object-cover saturate-[0.94]"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night-950/75 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-sand-50 sm:inset-x-5 sm:bottom-5">
                  <div>
                    <p className="flex items-center gap-1.5 text-[8.5px] font-semibold uppercase tracking-[0.2em] text-sand-200/85">
                      <MapPin className="h-3 w-3" />
                      Merzouga · Maroc
                    </p>
                    <p className="mt-1 font-display text-lg leading-tight">
                      Le dernier rayon, à dos de dromadaire.
                    </p>
                  </div>
                  <div className="shrink-0 border-l border-sand-50/30 pl-3 text-right text-[9px] leading-relaxed text-sand-200/85">
                    31.08° N
                    <br />
                    4.01° O
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-float-soft absolute -right-2 top-16 max-w-[10.5rem] rounded-2xl border border-sand-200 bg-sand-50/95 p-3.5 shadow-[0_20px_45px_-25px_rgba(42,29,21,0.55)] backdrop-blur sm:-right-6 sm:top-20">
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-clay-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-clay-500" />
                </span>
                <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-clay-600">
                  Prochain départ
                </p>
              </div>
              <p className="mt-1.5 font-display text-[15px] leading-tight text-ink-900">
                Merzouga
                <br />
                du 12 au 16 oct.
              </p>
              <p className="mt-1 text-[9.5px] text-ink-500">4 places restantes</p>
            </div>

            <div className="absolute -bottom-7 -left-4 rounded-2xl border border-sand-200 bg-sand-50/97 px-3.5 py-3 shadow-[0_20px_45px_-25px_rgba(42,29,21,0.55)] backdrop-blur sm:-left-8">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-clay-500/10 text-clay-600">
                  <Sun className="h-4 w-4" />
                </span>
                <div className="pr-1">
                  <p className="font-display text-base leading-none text-ink-900">
                    28 °C <span className="ml-1 font-sans text-[9px] font-medium text-ink-500">· Merzouga</span>
                  </p>
                  <p className="mt-1 text-[8.5px] uppercase tracking-[0.12em] text-ink-500">
                    Ciel dégagé · 4 places
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- MARQUEE ---------------- */}
      <div className="marquee-track overflow-hidden border-y border-ink-900/10 bg-sand-100">
        <div className="flex w-full">
          <div className="animate-marquee flex min-w-max items-center py-4">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="flex items-center"
                aria-hidden={group === 1 ? "true" : undefined}
              >
                {marqueeItems.map((item) => (
                  <span key={`${group}-${item}`} className="flex items-center">
                    <span className="px-5 font-display text-[13px] italic text-ink-700 sm:px-7 sm:text-sm">
                      {item}
                    </span>
                    <Sun className="h-3.5 w-3.5 text-ochre-500" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------------- LE COMPAS ---------------- */}
      <section
        id="compass"
        className="relative scroll-mt-20 overflow-hidden bg-night-950 py-20 text-sand-50 sm:py-24 lg:py-28"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 hidden -translate-y-1/2 -rotate-90 text-[9px] font-semibold uppercase tracking-[0.4em] text-sand-100/20 xl:block"
        >
          Chapitre 01 — La boussole
        </span>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(185,90,54,0.42),rgba(185,90,54,0.08)_55%,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-56 -left-40 h-[30rem] w-[30rem] rounded-full border border-sand-100/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-24 h-[22rem] w-[22rem] rounded-full border border-sand-100/[0.07]"
        />
        <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-ochre-300">
              <Compass className="h-4 w-4" />
              L'expérience Odyssée
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,5.4vw,3.5rem)] leading-[1.03] tracking-[-0.03em] text-sand-50">
              Et si le hasard dessinait votre prochain{" "}
              <em className="text-ochre-300">voyage</em> ?
            </h2>
            <p className="mt-5 max-w-md text-[14px] leading-relaxed text-sand-100/65">
              Trois questions, trente secondes, et une petite boussole qui vous
              chuchote une destination. Aucune donnée collectée, juste un
              prétexte pour rêver un peu.
            </p>

            <ul className="mt-7 space-y-3.5">
              {[
                "Une destination choisie parmi nos coups de cœur",
                "Un itinéraire complet, modulable à votre envie",
                "Un conseiller pour en parler, sans engagement",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[12.5px] text-sand-100/80">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-ochre-400/40 text-ochre-300">
                    <Check className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex items-start gap-3 border-t border-sand-100/15 pt-6">
              <Quote className="mt-1 h-5 w-7 shrink-0 text-ochre-400/60" />
              <div>
                <p className="max-w-sm font-display text-[15px] italic leading-snug text-sand-100/90">
                  La bonne destination n'est pas la plus loin. C'est celle qui
                  vous ressemble.
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-sand-100/45">
                  Léa Aït-Mansour · Fondatrice
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="absolute -top-5 right-6 z-10 flex items-center gap-1.5 rounded-full bg-ochre-400 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-night-950 shadow-lg rotate-2">
              <Sparkle className="h-3.5 w-3.5" />
              3 questions · 30 secondes
            </div>
            <Quiz onDiscover={onDiscover} onContact={onPlan} />
            <p className="mt-4 text-center text-[10px] text-sand-100/40">
              Déjà 2 300 boussoles tournées ce mois-ci.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- FEATURED DESTINATIONS ---------------- */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow text-clay-600">
                  <span className="h-px w-8 bg-clay-400" aria-hidden="true" />
                  Carnet de routes · Sélection de la saison
                </p>
                <h2 className="mt-4 max-w-xl font-display text-[clamp(2.1rem,5.2vw,3.3rem)] leading-[1.04] tracking-[-0.03em] text-ink-900">
                  Trois façons de suivre <em className="text-clay-500">le soleil.</em>
                </h2>
              </div>
              <div className="flex flex-col items-start gap-3 sm:items-end">
                <p className="max-w-xs text-[12.5px] leading-relaxed text-ink-500 sm:text-right">
                  Des itinéraires testés, retestés, et surtout modifiables. C'est
                  vous qui décidez du rythme.
                </p>
                <button
                  onClick={() => navigate("/destinations")}
                  className="group flex items-center gap-2 text-[12px] font-semibold text-clay-600 transition hover:text-clay-700"
                >
                  Voir les 6 destinations
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((destination, index) => (
              <Reveal key={destination.id} delay={index * 90}>
                <DestinationCard
                  destination={destination}
                  onOpen={() => onDiscover(destination.id)}
                />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-sand-300/70 bg-sand-100/60 px-5 py-4 sm:flex-row sm:items-center">
            <p className="flex items-center gap-2.5 text-[12px] text-ink-700">
              <Sparkle className="h-4 w-4 shrink-0 text-clay-500" />
              <span>
                <span className="font-semibold text-ink-900">Besoin d'une autre idée ?</span>{" "}
                Nous dessinons aussi hors des sentiers, sur simple demande.
              </span>
            </p>
            <button
              onClick={() => onPlan()}
              className="group flex shrink-0 items-center gap-2 text-[11.5px] font-semibold text-clay-600 hover:text-clay-700"
            >
              Inventer mon voyage
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ---------------- APPROACH ---------------- */}
      <section id="approche" className="scroll-mt-20 border-y border-ink-900/10 bg-sand-100 py-20 sm:py-24">
        <div className="container-page grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <Reveal className="relative">
            <div className="relative mx-auto max-w-md">
              <div className="arch overflow-hidden border border-sand-300/80 bg-sand-50 p-2">
                <div className="arch overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/31356131/pexels-photo-31356131.png?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1100"
                    alt="Riad marocain : arches, patio et bassin aux reflets verts"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover saturate-[0.94]"
                  />
                </div>
              </div>
              <div className="absolute -bottom-5 right-0 max-w-[15rem] rounded-2xl border border-sand-300/70 bg-sand-50/95 p-4 shadow-[0_24px_50px_-30px_rgba(42,29,21,0.5)] backdrop-blur sm:-right-4">
                <div className="flex items-center gap-2">
                  <Sun className="h-4 w-4 text-clay-500" />
                  <p className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-clay-600">
                    Notre maison
                  </p>
                </div>
                <p className="mt-1.5 font-display text-[16px] leading-tight text-ink-900">
                  Riad el Sabah
                </p>
                <p className="mt-1 text-[10px] leading-relaxed text-ink-500">
                  Marrakech, pour préparer votre départ autour d'un thé.
                </p>
              </div>
              <div className="absolute -left-3 -top-4 hidden h-24 w-24 animate-slow-spin items-center justify-center rounded-full border border-dashed border-clay-400/50 bg-sand-100/80 p-3 text-center text-[8px] font-semibold uppercase leading-tight tracking-[0.12em] text-clay-600 sm:flex">
                100 %<br />
                sur-mesure
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className="eyebrow text-clay-600">
              <span className="h-px w-8 bg-clay-400" aria-hidden="true" />
              Notre façon de voyager
            </p>
            <h2 className="mt-4 max-w-lg font-display text-[clamp(2.05rem,5vw,3.2rem)] leading-[1.05] tracking-[-0.03em] text-ink-900">
              Le voyage commence bien avant <em className="text-clay-500">le départ.</em>
            </h2>
            <p className="mt-5 max-w-lg text-[13.5px] leading-relaxed text-ink-700 sm:text-[14px]">
              Nous ne vendons pas des nuits d'hôtel : nous composons une
              parenthèse. Un appel, quelques questions, puis un carnet qui vous
              ressemble — et que vous pouvez annoter autant que vous voulez.
            </p>

            <div className="mt-8">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="group flex gap-4 border-t border-ink-900/10 py-4 last:border-b"
                >
                  <span className="mt-0.5 font-display text-[11px] tabular-nums text-clay-500/80">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[17px] leading-snug text-ink-900 transition-colors group-hover:text-clay-600">
                      {value.title}
                    </h3>
                    <p className="mt-1 max-w-md text-[12px] leading-relaxed text-ink-500">
                      {value.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onPlan()}
              className="group mt-7 inline-flex items-center gap-2 text-[12px] font-semibold text-clay-600 transition hover:text-clay-700"
            >
              Rencontrer l'équipe
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow text-clay-600">
                  <span className="h-px w-8 bg-clay-400" aria-hidden="true" />
                  Carnets de voyage
                </p>
                <h2 className="mt-4 max-w-xl font-display text-[clamp(2.05rem,5vw,3.2rem)] leading-[1.05] tracking-[-0.03em] text-ink-900">
                  Ils sont revenus changés <span className="italic">(un peu).</span>
                </h2>
              </div>
              <div className="flex items-center gap-3 rounded-full border border-sand-300/80 bg-sand-100/60 px-4 py-2.5">
                <span className="font-display text-2xl leading-none text-ink-900">4,9</span>
                <div>
                  <div className="flex gap-0.5 text-ochre-500">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-2.5 w-2.5" />
                    ))}
                  </div>
                  <p className="mt-0.5 text-[9px] text-ink-500">sur 312 avis vérifiés</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 90}>
                <figure
                  className={`flex h-full flex-col justify-between rounded-[1.5rem] border p-6 ${
                    index === 1
                      ? "border-clay-600 bg-clay-500 text-sand-50 shadow-[0_24px_50px_-30px_rgba(135,57,31,0.8)]"
                      : "border-sand-300/70 bg-sand-100/45 text-ink-900"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className={`flex gap-0.5 ${index === 1 ? "text-ochre-300" : "text-ochre-500"}`}>
                        {[0, 1, 2, 3, 4].map((star) => (
                          <Star key={star} className="h-3 w-3" />
                        ))}
                      </div>
                      <Quote
                        className={`h-5 w-7 ${index === 1 ? "text-sand-50/30" : "text-clay-500/20"}`}
                      />
                    </div>
                    <blockquote
                      className={`mt-5 font-display text-[17px] leading-[1.4] ${
                        index === 1 ? "text-sand-50" : "text-ink-800"
                      }`}
                    >
                      « {testimonial.quote} »
                    </blockquote>
                  </div>
                  <figcaption className="mt-7 flex items-center gap-3">
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-full text-[10px] font-bold ${
                        index === 1
                          ? "bg-sand-50/15 text-sand-50"
                          : "bg-clay-500/10 text-clay-600"
                      }`}
                    >
                      {testimonial.initials}
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold">{testimonial.name}</p>
                      <p className={`mt-0.5 text-[10px] ${index === 1 ? "text-sand-100/60" : "text-ink-500"}`}>
                        {testimonial.detail}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- FINAL CTA ---------------- */}
      <section className="relative overflow-hidden">
        <img
          src="https://images.pexels.com/photos/12378901/pexels-photo-12378901.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1800&h=1000"
          alt=""
          loading="lazy"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-night-950/92 via-night-950/75 to-clay-700/45" />
        <div
          aria-hidden="true"
          className="absolute -right-20 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full border border-sand-100/15"
        />
        <div className="container-page relative py-20 text-center sm:py-24">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-ochre-300/40 text-ochre-300">
            <Sun className="h-6 w-6" />
          </span>
          <p className="eyebrow mt-5 justify-center text-ochre-300">À vous de jouer</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-[clamp(2.2rem,5.6vw,3.8rem)] leading-[1.03] tracking-[-0.03em] text-sand-50">
            Votre prochaine histoire commence par un coucher de{" "}
            <em className="text-ochre-300">soleil.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[13.5px] leading-relaxed text-sand-100/70">
            Dites-nous deux mots de ce qui vous fait rêver. On revient vers vous
            avec une première esquisse, sous 24 heures.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={() => onPlan()}
              className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-sand-50 px-6 py-4 text-sm font-semibold text-ink-900 transition hover:bg-ochre-300 sm:w-auto"
            >
              Imaginer mon voyage
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => navigate("/destinations")}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-sand-50/30 px-6 py-4 text-sm font-semibold text-sand-50 transition hover:border-sand-50/60 hover:bg-sand-50/10 sm:w-auto"
            >
              Explorer les destinations
            </button>
          </div>
          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] text-sand-100/50">
            <span className="flex items-center gap-1.5">
              <Check className="h-3 w-3 text-ochre-300" /> Sans engagement
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="h-3 w-3 text-ochre-300" /> Réponse sous 24 h
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="h-3 w-3 text-ochre-300" /> 100 % sur-mesure
            </span>
          </p>
        </div>
      </section>
    </main>
  );
}
