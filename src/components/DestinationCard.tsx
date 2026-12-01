import type { Destination } from "../data/destinations";
import { formatPrice } from "../data/destinations";
import { ArrowUpRight, Heart } from "./Icons";

interface DestinationCardProps {
  destination: Destination;
  onOpen: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export function DestinationCard({
  destination,
  onOpen,
  isFavorite,
  onToggleFavorite,
}: DestinationCardProps) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.65rem] bg-sand-200">
        <img
          src={destination.image}
          alt={`${destination.name}, ${destination.country} — ${destination.tagline}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night-950/85 via-night-950/20 to-night-950/5" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-ochre-400/15 mix-blend-soft-light"
        />

        <div className="absolute left-4 top-4 z-10 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-sand-50/95 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink-800 backdrop-blur">
            {destination.categories[0]}
          </span>
          <span className="rounded-full border border-sand-50/25 bg-night-950/25 px-2.5 py-1 text-[9.5px] font-medium tracking-[0.06em] text-sand-50 backdrop-blur">
            {destination.duration}
          </span>
        </div>

        {onToggleFavorite && (
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label={
              isFavorite
                ? `Retirer ${destination.name} de mes coups de cœur`
                : `Ajouter ${destination.name} à mes coups de cœur`
            }
            aria-pressed={Boolean(isFavorite)}
            className={`absolute right-3.5 top-3.5 z-20 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition-all duration-300 ${
              isFavorite
                ? "bg-clay-500 text-sand-50"
                : "bg-sand-50/90 text-ink-700 hover:bg-sand-50 hover:text-clay-600"
            }`}
          >
            <Heart className={`h-[17px] w-[17px] ${isFavorite ? "fill-current" : ""}`} />
          </button>
        )}

        <button
          type="button"
          onClick={onOpen}
          className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-offset-[-5px]"
          aria-label={`Découvrir l'itinéraire ${destination.name}`}
        />

        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-0 text-sand-50 sm:inset-x-5 sm:bottom-5">
          <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-sand-200/85">
            {destination.country} · {destination.place}
          </p>
          <div className="mt-1.5 flex items-end justify-between gap-3">
            <h3 className="font-display text-[1.7rem] leading-none tracking-[-0.03em] sm:text-3xl">
              {destination.name}
            </h3>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-sand-50/35 bg-sand-50/10 transition-all duration-300 group-hover:border-sand-50 group-hover:bg-sand-50 group-hover:text-ink-900">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-sand-50/25 pt-2.5 text-[11px]">
            <span className="text-sand-200/85">À partir de</span>
            <span className="font-semibold text-sand-50">
              {formatPrice(destination.price)} € <span className="font-normal text-sand-200/75">/ pers.</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[14px] font-medium leading-snug text-ink-800">
            {destination.tagline}
          </p>
          <p className="mt-1.5 text-[11.5px] text-ink-500">
            {destination.tags.join(" · ")} — {destination.season}
          </p>
        </div>
        <span className="mt-1 shrink-0 font-display text-xs italic text-clay-500">
          {destination.days} j.
        </span>
      </div>
    </article>
  );
}
