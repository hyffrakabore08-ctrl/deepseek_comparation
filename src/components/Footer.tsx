import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Download,
  FileCode,
  Instagram,
  Linkedin,
  Logo,
  Mail,
  MapPin,
  Phone,
  Pinterest,
  Sun,
} from "./Icons";

interface FooterProps {
  navigate: (path: string) => void;
  goCompass: () => void;
}

export function Footer({ navigate, goCompass }: FooterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden bg-night-950 text-sand-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(209,143,64,0.28),rgba(209,143,64,0.04)_58%,transparent_72%)]"
      />
      <div className="container-page relative">
        <div className="grid gap-10 border-b border-sand-100/15 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <p className="eyebrow text-ochre-300">
              <Sun className="h-4 w-4" />
              La lettre du soir
            </p>
            <h2 className="mt-4 max-w-md font-display text-3xl leading-[1.1] tracking-tight text-sand-50 sm:text-[2.6rem]">
              De belles adresses, jamais trop de bruit.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-sand-100/65">
              Une fois par mois : un carnet de route, une adresse tenue secrète et
              l'envie de partir un peu plus loin.
            </p>
          </div>
          <div>
            <form onSubmit={subscribe} noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Votre adresse e-mail
              </label>
              <div className="relative">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setStatus("idle");
                  }}
                  placeholder="votre@email.fr"
                  className="w-full rounded-full border border-sand-100/20 bg-sand-100/[0.06] py-4 pl-5 pr-28 text-sm text-sand-50 transition placeholder:text-sand-100/40 focus:border-ochre-400 focus:outline-none focus:ring-4 focus:ring-ochre-400/10"
                  aria-invalid={status === "error"}
                  aria-describedby="newsletter-status"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 flex -translate-y-1/2 items-center gap-1.5 rounded-full bg-sand-100 px-4 py-2.5 text-[12px] font-semibold text-night-950 transition hover:bg-ochre-300"
                >
                  S'inscrire
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
            <p
              id="newsletter-status"
              role="status"
              className={`mt-2.5 min-h-5 pl-2 text-[11.5px] ${
                status === "error" ? "text-clay-400" : "text-ochre-300"
              }`}
            >
              {status === "success" && (
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5" />
                  Merci, votre première lettre arrive bientôt.
                </span>
              )}
              {status === "error" &&
                "Cette adresse e-mail semble incomplète. Promis, on ne l'utilise que pour le meilleur."}
              {status === "idle" &&
                "Zéro publicité. Un clic pour se désabonner, toujours."}
            </p>
          </div>
        </div>

        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.8fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-11 w-10 text-ochre-300" />
              <div>
                <p className="font-display text-2xl leading-none text-sand-50">Odyssée</p>
                <p className="mt-1 text-[7.5px] font-bold uppercase tracking-[0.3em] text-sand-100/45">
                  Voyages sur mesure
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-[17rem] text-[13px] leading-relaxed text-sand-100/60">
              Nous dessinons des voyages à hauteur d'homme, entre dunes ocre,
              médinas et ciels embrasés. Depuis 2013.
            </p>
            <div className="mt-6 flex gap-2">
              {[
                { label: "Instagram", Icon: Instagram },
                { label: "Pinterest", Icon: Pinterest },
                { label: "LinkedIn", Icon: Linkedin },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href={`https://www.${label.toLowerCase()}.com`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Odyssée sur ${label}`}
                  className="grid h-9 w-9 place-items-center rounded-full border border-sand-100/20 text-sand-100/70 transition hover:border-ochre-400/60 hover:bg-sand-100/5 hover:text-ochre-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-ochre-300">
              Explorer
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-sand-100/70">
              {[
                { label: "Accueil", action: () => navigate("/") },
                { label: "Destinations", action: () => navigate("/destinations") },
                { label: "Le Compas", action: goCompass },
                { label: "Contact", action: () => navigate("/contact") },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={link.action}
                    className="group inline-flex items-center gap-1.5 transition hover:text-sand-50"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-ochre-300">
              L'agence
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-sand-100/70">
              <li>
                <button onClick={() => navigate("/#approche")} className="transition hover:text-sand-50">
                  Notre façon de voyager
                </button>
              </li>
              <li>
                <button onClick={() => navigate("/contact")} className="transition hover:text-sand-50">
                  Rencontrer l'équipe
                </button>
              </li>
              <li>
                <button onClick={() => navigate("/destinations")} className="transition hover:text-sand-50">
                  Voyager responsable
                </button>
              </li>
              <li>
                <button onClick={() => navigate("/contact")} className="transition hover:text-sand-50">
                  Questions fréquentes
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-ochre-300">
              On s'écrit ?
            </h3>
            <ul className="mt-4 space-y-3 text-[13px] text-sand-100/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ochre-400" />
                <span>
                  12 rue des Dunes
                  <br />
                  75011 Paris
                </span>
              </li>
              <li>
                <a href="mailto:bonjour@odyssee.travel" className="flex items-center gap-2.5 transition hover:text-sand-50">
                  <Mail className="h-4 w-4 shrink-0 text-ochre-400" />
                  bonjour@odyssee.travel
                </a>
              </li>
              <li>
                <a href="tel:+33184802210" className="flex items-center gap-2.5 transition hover:text-sand-50">
                  <Phone className="h-4 w-4 shrink-0 text-ochre-400" />
                  01 84 80 22 10
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ochre-400" />
                <span>
                  Mardi — samedi
                  <br />
                  9h30 — 18h30
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-sand-100/15 bg-sand-100/[0.04] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ochre-400/15 text-ochre-300">
              <FileCode className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-ochre-300">
                Ressources du projet
              </p>
              <p className="mt-1 max-w-md text-[11px] leading-relaxed text-sand-100/55">
                Code source React complet, version HTML autonome, polices et
                crédits photo Pexels.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <a
              href="odyssee-source.zip"
              download
              className="group flex items-center gap-2 rounded-full bg-sand-100 px-4 py-2.5 text-[11px] font-semibold text-night-950 transition hover:bg-ochre-300"
            >
              <Download className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              Code source (.zip)
            </a>
            <a
              href="odyssee.html"
              download
              className="group flex items-center gap-2 rounded-full border border-sand-100/25 px-4 py-2.5 text-[11px] font-semibold text-sand-100 transition hover:border-sand-100/60 hover:bg-sand-100/10"
            >
              <FileCode className="h-3.5 w-3.5" />
              HTML autonome
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-sand-100/15 py-6 text-[11px] text-sand-100/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Odyssée — Voyages sur mesure. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <button onClick={() => navigate("/contact")} className="transition hover:text-sand-100">
              Mentions légales
            </button>
            <button onClick={() => navigate("/contact")} className="transition hover:text-sand-100">
              Confidentialité
            </button>
            <span className="flex items-center gap-1.5 text-sand-100/35">
              <Sun className="h-3.5 w-3.5 text-ochre-400/70" />
              Imaginé au soleil · Photos Pexels
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
