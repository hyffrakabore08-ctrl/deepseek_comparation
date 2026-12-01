import { useEffect, useRef } from "react";
import type { Destination } from "../data/destinations";
import { formatPrice } from "../data/destinations";
import { ArrowRight, Check, Close, MapPin, Sparkle } from "./Icons";

interface DestinationModalProps {
  destination: Destination;
  onClose: () => void;
  onRequest: (destinationName: string) => void;
}

export function DestinationModal({ destination, onClose, onRequest }: DestinationModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
      <div
        className="animate-fade absolute inset-0 bg-night-950/65 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="destination-modal-title"
        className="animate-rise relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-[1.9rem] bg-sand-50 shadow-2xl sm:max-h-[88vh] sm:rounded-[1.9rem]"
      >
        <div className="relative h-56 overflow-hidden sm:h-72">
          <img
            src={destination.image}
            alt={`${destination.name}, ${destination.country}`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night-950/85 via-night-950/20 to-transparent" />
          <button
            ref={closeRef}
            onClick={onClose}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-sand-50/95 text-ink-900 shadow-lg transition hover:bg-sand-50"
            aria-label="Fermer la fiche destination"
          >
            <Close className="h-5 w-5" />
          </button>
          <div className="absolute inset-x-5 bottom-5 text-sand-50 sm:inset-x-8 sm:bottom-6">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-sand-200/90">
              <MapPin className="h-3.5 w-3.5" />
              {destination.country} · {destination.place}
            </p>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
              <h2
                id="destination-modal-title"
                className="font-display text-4xl leading-none tracking-tight sm:text-5xl"
              >
                {destination.name}
              </h2>
              <span className="rounded-full border border-sand-50/30 bg-sand-50/10 px-3 py-1 text-[10px] tracking-[0.1em] backdrop-blur">
                {destination.coordinates}
              </span>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-8">
          <p className="font-display text-xl italic leading-snug text-clay-600 sm:text-2xl">
            {destination.tagline}
          </p>
          <p className="mt-3 text-[13.5px] leading-relaxed text-ink-700">
            {destination.description}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { label: "Durée", value: destination.duration },
              { label: "À partir de", value: `${formatPrice(destination.price)} €` },
              { label: "Meilleure saison", value: destination.season },
              { label: "Formule", value: "Sur mesure" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-sand-300/70 bg-sand-100/70 p-3">
                <p className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-ink-500">
                  {item.label}
                </p>
                <p className="mt-1 text-[12px] font-medium leading-snug text-ink-900">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-7">
            <p className="eyebrow text-clay-600">
              <Sparkle className="h-3.5 w-3.5" /> Le fil du voyage
            </p>
            <ol className="mt-4 space-y-0">
              {destination.highlights.map((highlight, index) => (
                <li key={highlight.title} className="relative flex gap-4 pb-5 last:pb-0">
                  {index < destination.highlights.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[15px] top-8 bottom-0 w-px bg-sand-300"
                    />
                  )}
                  <span className="relative z-10 mt-0.5 grid h-[31px] w-[31px] shrink-0 place-items-center rounded-full border border-ochre-400/60 bg-sand-100 font-display text-[11px] text-clay-700">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-ochre-600">
                      {highlight.label}
                    </p>
                    <h3 className="mt-0.5 font-display text-[1.05rem] text-ink-900">{highlight.title}</h3>
                    <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink-500">{highlight.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-sand-300/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 text-[11px] leading-snug text-ink-500">
              <Check className="h-4 w-4 shrink-0 text-clay-500" />
              Itinéraire entièrement modulable, vols non inclus.
            </p>
            <button
              onClick={() => {
                onRequest(destination.name);
                onClose();
              }}
              className="group flex shrink-0 items-center justify-center gap-2 rounded-full bg-clay-500 px-5 py-3 text-[12.5px] font-semibold text-sand-50 transition hover:bg-clay-600"
            >
              Demander ce voyage
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
