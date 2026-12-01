import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { destinations } from "../data/destinations";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Close,
  Compass,
  Mail,
  MapPin,
  Phone,
  Plus,
  Sparkle,
  Sun,
  Users,
  Wallet,
} from "../components/Icons";

interface ContactProps {
  prefill: string | null;
  navigate: (path: string) => void;
}

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  destination: string;
  departure: string;
  travelers: string;
  budget: string;
  message: string;
  consent: boolean;
}

interface Confirmation {
  firstName: string;
  email: string;
  destination: string;
  reference: string;
}

const initialForm: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  destination: "",
  departure: "",
  travelers: "2 voyageurs",
  budget: "À définir ensemble",
  message: "",
  consent: false,
};

const faqs = [
  {
    question: "Sous quel délai recevrai-je une proposition ?",
    answer:
      "Nous répondons toujours sous 24 h ouvrées, souvent bien avant. Une première esquisse d'itinéraire vous est envoyée sous 48 à 72 h, suivie d'un appel pour l'ajuster ensemble.",
  },
  {
    question: "Est-ce que tout est modifiable ?",
    answer:
      "Absolument. Les itinéraires du carnet sont des points de départ : nombre de nuits, rythme, adresses, expériences. Nous retravaillons la proposition autant que nécessaire, sans supplément.",
  },
  {
    question: "Quel budget dois-je prévoir ?",
    answer:
      "Comptez à partir de 420 € par personne pour une escapade de deux jours, et de 980 € pour quatre jours. Les vols ne sont pas inclus, mais nous pouvons les réserver pour vous. Tout est détaillé avant validation.",
  },
  {
    question: "Voyagez-vous avec des enfants ?",
    answer:
      "Oui, et avec plaisir. Nous adaptons les étapes, les temps de trajet et les hébergements à l'âge des enfants. Les familles représentent un tiers de nos voyageurs.",
  },
];

export function Contact({ prefill, navigate }: ContactProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!prefill) return;
    setForm((current) => ({ ...current, destination: prefill }));
    setErrors((current) => ({ ...current, destination: "" }));
  }, [prefill]);

  useEffect(() => {
    if (!confirmation) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setConfirmation(null);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [confirmation]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = event.target as HTMLInputElement;
    const { name, value, type, checked } = target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (form.firstName.trim().length < 2) nextErrors.firstName = "Dites-nous au moins votre prénom.";
    if (form.lastName.trim().length < 2) nextErrors.lastName = "Votre nom nous aide à vous répondre.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      nextErrors.email = "Cette adresse e-mail semble incomplète.";
    if (form.phone.trim() && !/^[+0-9 ().-]{8,20}$/.test(form.phone.trim()))
      nextErrors.phone = "Ce numéro semble ne pas être complet (facultatif).";
    if (!form.destination) nextErrors.destination = "Choisissez une destination, même approximative.";
    if (form.message.trim().length < 15)
      nextErrors.message = "Encore quelques mots (15 caractères minimum) pour nous inspirer.";
    if (!form.consent) nextErrors.consent = "Merci d'accepter d'être recontacté(e).";
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }

    setConfirmation({
      firstName: form.firstName.trim(),
      email: form.email.trim(),
      destination: form.destination,
      reference: `ODY-${Math.floor(1000 + Math.random() * 9000)}`,
    });
    setForm(initialForm);
    setErrors({});
  };

  const closeConfirmation = () => setConfirmation(null);

  return (
    <main>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden border-b border-ink-900/10 bg-sand-100">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(226,168,98,0.32),transparent_68%)]"
        />
        <div className="container-page relative grid items-end gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:py-18">
          <div>
            <p className="eyebrow text-clay-600">
              <span className="h-px w-8 bg-clay-400" aria-hidden="true" />
              Écrivons la suite
            </p>
            <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.4rem,6.5vw,4.2rem)] leading-[0.98] tracking-[-0.035em] text-ink-900">
              Racontez-nous votre prochain{" "}
              <em className="text-clay-500">coucher de soleil.</em>
            </h1>
            <p className="mt-5 max-w-xl text-[14px] leading-relaxed text-ink-700">
              Un appel, un café ou un simple message : dites-nous ce qui vous
              ferait sourire dans trois mois. Nous nous occupons du reste.
            </p>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-sand-300/70 bg-sand-50/70 p-4 backdrop-blur sm:p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-clay-500/10 text-clay-600">
              <Sun className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-clay-600">
                Une question, simplement ?
              </p>
              <p className="mt-1 text-[12.5px] leading-snug text-ink-700">
                Une vraie personne vous répond, du mardi au samedi.
              </p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-ink-900">
                <a href="tel:+33184802210" className="transition hover:text-clay-600">
                  01 84 80 22 10
                </a>
                <a href="mailto:bonjour@odyssee.travel" className="transition hover:text-clay-600">
                  bonjour@odyssee.travel
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- FORMULAIRE ---------------- */}
      <section className="py-12 sm:py-16">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
          <aside className="space-y-5 lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-clay-600 p-6 text-sand-50 shadow-[0_30px_60px_-35px_rgba(135,57,31,0.8)] sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border border-sand-50/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full border border-sand-50/10"
              />
              <div className="relative">
                <div className="flex items-center gap-2">
                  <Sun className="h-5 w-5 text-ochre-300" />
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-ochre-300">
                    On s'occupe du reste
                  </p>
                </div>
                <h2 className="mt-4 max-w-[17rem] font-display text-[1.75rem] leading-[1.08] tracking-[-0.02em]">
                  Parlons de votre prochaine <em className="text-ochre-300">histoire.</em>
                </h2>
                <p className="mt-3 text-[12px] leading-relaxed text-sand-100/75">
                  Décrivez-nous ce qui vous fait rêver : un souvenir, une photo,
                  deux mots. Nous ferons le reste.
                </p>

                <ul className="mt-7 space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand-50/10">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-sand-100/55">
                        Téléphone
                      </p>
                      <a
                        href="tel:+33184802210"
                        className="text-[13px] font-medium transition hover:text-ochre-300"
                      >
                        01 84 80 22 10
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand-50/10">
                      <Mail className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-sand-100/55">
                        E-mail
                      </p>
                      <a
                        href="mailto:bonjour@odyssee.travel"
                        className="text-[13px] font-medium transition hover:text-ochre-300"
                      >
                        bonjour@odyssee.travel
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand-50/10">
                      <MapPin className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-sand-100/55">
                        Maison Odyssée
                      </p>
                      <p className="text-[13px] font-medium">
                        12 rue des Dunes, 75011 Paris
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 border-t border-sand-50/20 pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2" aria-hidden="true">
                      <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-clay-600 bg-ochre-300 text-[9px] font-bold text-clay-700">
                        LA
                      </span>
                      <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-clay-600 bg-sand-200 text-[9px] font-bold text-clay-700">
                        KA
                      </span>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold">Léa & Karim, vos conseillers</p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[9.5px] text-sand-100/60">
                        <span className="h-1.5 w-1.5 rounded-full bg-ochre-300" />
                        Mardi — samedi · 9h30 — 18h30
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[1.4rem] border border-sand-300/70 bg-sand-100/60 p-5">
              <h3 className="font-display text-[16px] text-ink-900">Vous préférez la voix ?</h3>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-500">
                Appelez-nous directement, nous décrochons entre deux carnets.
                Comptez vingt minutes pour un premier échange, sans engagement.
              </p>
              <a
                href="tel:+33184802210"
                className="group mt-3.5 flex items-center justify-between gap-2 rounded-full border border-ink-900/15 px-4 py-2.5 text-[11px] font-semibold text-ink-900 transition hover:border-clay-500 hover:text-clay-600"
              >
                Appeler maintenant
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="flex items-start gap-2.5 px-1 text-[10px] leading-relaxed text-ink-500">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay-500" />
              Vos données restent entre nous. Aucune revente, aucune publicité,
              et une suppression sur simple demande.
            </div>
          </aside>

          <div>
            {prefill && (
              <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-ochre-400/60 bg-ochre-400/10 px-4 py-3 text-[11.5px] leading-relaxed text-ink-700">
                <Sparkle className="mt-0.5 h-4 w-4 shrink-0 text-ochre-600" />
                <span>
                  Le Compas vous a soufflé <strong className="text-ink-900">{prefill}</strong>.
                  C'est noté dans le formulaire — ajustez-le si l'envie vous vient.
                </span>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[1.75rem] border border-sand-300/70 bg-[#fffdf8] p-5 shadow-[0_30px_70px_-50px_rgba(42,29,21,0.55)] sm:p-8"
            >
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-sand-200 pb-5">
                <div>
                  <p className="eyebrow text-clay-600">
                    <Compass className="h-3.5 w-3.5" />
                    Votre demande
                  </p>
                  <h2 className="mt-2 font-display text-[1.8rem] leading-none tracking-[-0.025em] text-ink-900">
                    Quelques mots suffisent.
                  </h2>
                </div>
                <p className="text-[9.5px] text-ink-500">
                  <span className="text-clay-500">*</span> Champs obligatoires — 2 minutes
                </p>
              </div>

              {/* 01 — Coordonnées */}
              <fieldset className="mt-6">
                <legend className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-900">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-sand-200 font-display text-[10px] leading-none text-ink-700">
                    1
                  </span>
                  Vous
                </legend>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="field-firstName" className="mb-1.5 block text-[11px] font-semibold text-ink-800">
                      Prénom <span className="text-clay-500">*</span>
                    </label>
                    <input
                      id="field-firstName"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      value={form.firstName}
                      onChange={handleChange}
                      placeholder="Camille"
                      className="field"
                      aria-invalid={Boolean(errors.firstName)}
                      aria-describedby={errors.firstName ? "error-firstName" : undefined}
                    />
                    {errors.firstName && (
                      <p id="error-firstName" className="mt-1 text-[10.5px] text-clay-600">
                        {errors.firstName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="field-lastName" className="mb-1.5 block text-[11px] font-semibold text-ink-800">
                      Nom <span className="text-clay-500">*</span>
                    </label>
                    <input
                      id="field-lastName"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      value={form.lastName}
                      onChange={handleChange}
                      placeholder="Dupont"
                      className="field"
                      aria-invalid={Boolean(errors.lastName)}
                      aria-describedby={errors.lastName ? "error-lastName" : undefined}
                    />
                    {errors.lastName && (
                      <p id="error-lastName" className="mt-1 text-[10.5px] text-clay-600">
                        {errors.lastName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="field-email" className="mb-1.5 block text-[11px] font-semibold text-ink-800">
                      E-mail <span className="text-clay-500">*</span>
                    </label>
                    <input
                      id="field-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="camille@exemple.fr"
                      className="field"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "error-email" : undefined}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1 text-[10.5px] text-clay-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="field-phone" className="mb-1.5 block text-[11px] font-semibold text-ink-800">
                      Téléphone <span className="font-normal text-ink-500">(facultatif)</span>
                    </label>
                    <input
                      id="field-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="06 12 34 56 78"
                      className="field"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "error-phone" : undefined}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1 text-[10.5px] text-clay-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>
              </fieldset>

              {/* 02 — Le voyage */}
              <fieldset className="mt-7 border-t border-sand-200 pt-6">
                <legend className="flex items-center gap-2.5 pt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-900">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-sand-200 font-display text-[10px] leading-none text-ink-700">
                    2
                  </span>
                  Votre voyage
                </legend>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="field-destination" className="mb-1.5 block text-[11px] font-semibold text-ink-800">
                      Destination rêvée <span className="text-clay-500">*</span>
                    </label>
                    <select
                      id="field-destination"
                      name="destination"
                      value={form.destination}
                      onChange={handleChange}
                      className="field field-select"
                      aria-invalid={Boolean(errors.destination)}
                      aria-describedby={errors.destination ? "error-destination" : undefined}
                    >
                      <option value="">Choisissez une destination…</option>
                      {destinations.map((destination) => (
                        <option key={destination.id} value={destination.name}>
                          {destination.name} — {destination.country}
                        </option>
                      ))}
                      <option value="Je ne sais pas encore">Je ne sais pas encore — surprenez-moi</option>
                      <option value="Un voyage entièrement sur-mesure">Un voyage entièrement sur-mesure</option>
                    </select>
                    {errors.destination && (
                      <p id="error-destination" className="mt-1 text-[10.5px] text-clay-600">
                        {errors.destination}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="field-departure" className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-ink-800">
                      <Calendar className="h-3.5 w-3.5 text-ink-500" />
                      Départ envisagé
                    </label>
                    <input
                      id="field-departure"
                      name="departure"
                      type="date"
                      min={new Date().toISOString().split("T")[0]}
                      value={form.departure}
                      onChange={handleChange}
                      className="field"
                    />
                    <p className="mt-1 text-[9.5px] text-ink-500">Flexible ? Laissez vide.</p>
                  </div>
                  <div>
                    <label htmlFor="field-travelers" className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-ink-800">
                      <Users className="h-3.5 w-3.5 text-ink-500" />
                      Voyageurs
                    </label>
                    <select
                      id="field-travelers"
                      name="travelers"
                      value={form.travelers}
                      onChange={handleChange}
                      className="field field-select"
                    >
                      {["1 voyageur", "2 voyageurs", "3 voyageurs", "4 voyageurs", "5 à 8 voyageurs", "9 voyageurs et +"].map(
                        (option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="field-budget" className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-ink-800">
                      <Wallet className="h-3.5 w-3.5 text-ink-500" />
                      Budget par personne <span className="font-normal text-ink-500">(hors vols)</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {["Moins de 800 €", "800 — 1 200 €", "1 200 — 2 000 €", "2 000 € et +", "À définir ensemble"].map(
                        (option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setForm((current) => ({ ...current, budget: option }))}
                            aria-pressed={form.budget === option}
                            className={`rounded-full border px-3 py-2 text-[10.5px] font-medium transition ${
                              form.budget === option
                                ? "border-clay-500 bg-clay-500 text-sand-50"
                                : "border-sand-300 bg-sand-50 text-ink-700 hover:border-clay-400 hover:text-clay-600"
                            }`}
                          >
                            {option}
                          </button>
                        )
                      )}
                    </div>
                    <input type="hidden" id="field-budget" name="budget" value={form.budget} readOnly />
                  </div>
                </div>
              </fieldset>

              {/* 03 — Message */}
              <fieldset className="mt-7 border-t border-sand-200 pt-6">
                <legend className="flex items-center gap-2.5 pt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-900">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-sand-200 font-display text-[10px] leading-none text-ink-700">
                    3
                  </span>
                  Le mot de la fin
                </legend>
                <div className="mt-4">
                  <label htmlFor="field-message" className="mb-1.5 block text-[11px] font-semibold text-ink-800">
                    Racontez-nous <span className="text-clay-500">*</span>
                  </label>
                  <textarea
                    id="field-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Un anniversaire à fêter, une envie de désert, des enfants de 6 et 9 ans, un budget autour de 1 500 € par personne…"
                    className="field resize-none"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "error-message" : undefined}
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1 text-[10.5px] text-clay-600">
                      {errors.message}
                    </p>
                  )}
                  <p className="mt-1 text-right text-[9px] text-ink-500">{form.message.length} caractères</p>
                </div>

                <div className="mt-3">
                  <label
                    htmlFor="field-consent"
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                      errors.consent ? "border-clay-500 bg-clay-500/5" : "border-sand-200 bg-sand-100/40"
                    }`}
                  >
                    <input
                      id="field-consent"
                      name="consent"
                      type="checkbox"
                      checked={form.consent}
                      onChange={handleChange}
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#b95a36]"
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? "error-consent" : undefined}
                    />
                    <span className="text-[10.5px] leading-relaxed text-ink-600">
                      J'accepte qu'Odyssée conserve ces informations pour me
                      recontacter au sujet de mon voyage. Aucune revente, aucune
                      publicité. <span className="text-clay-500">*</span>
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="error-consent" className="mt-1 text-[10.5px] text-clay-600">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-center gap-1.5 text-[10px] text-ink-500">
                    <Clock className="h-3.5 w-3.5" />
                    Réponse sous 24 h ouvrées
                  </p>
                  <button
                    type="submit"
                    className="group flex items-center justify-center gap-2.5 rounded-full bg-clay-500 px-6 py-3.5 text-[12.5px] font-semibold text-sand-50 shadow-[0_16px_32px_-18px_rgba(135,57,31,0.9)] transition-all duration-300 hover:bg-clay-600"
                  >
                    Envoyer ma demande
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
                <p className="mt-3 text-center text-[9.5px] italic text-ink-500 sm:text-right">
                  Promis : pas de relance toutes les trois heures.
                </p>
              </fieldset>
            </form>
          </div>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="border-t border-ink-900/10 bg-sand-100 py-16 sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
          <div>
            <p className="eyebrow text-clay-600">
              <Sparkle className="h-3.5 w-3.5" />
              Avant de partir
            </p>
            <h2 className="mt-3 max-w-xs font-display text-[2rem] leading-[1.05] tracking-[-0.025em] text-ink-900">
              Les questions qu'on nous pose <em className="text-clay-500">souvent.</em>
            </h2>
            <p className="mt-4 max-w-xs text-[12px] leading-relaxed text-ink-500">
              Une autre question ? Écrivez-nous, nous répondons avec plaisir —
              même le dimanche, si le soleil est de la partie.
            </p>
            <a
              href="mailto:bonjour@odyssee.travel"
              className="mt-5 inline-flex items-center gap-2 text-[11.5px] font-semibold text-clay-600 transition hover:text-clay-700"
            >
              bonjour@odyssee.travel
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="divide-y divide-ink-900/10 border-y border-ink-900/10">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[13px] font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink-900/15 text-ink-700 transition-all duration-300 group-open:rotate-45 group-open:border-clay-500 group-open:bg-clay-500 group-open:text-sand-50">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl pr-10 text-[11.5px] leading-relaxed text-ink-500">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CONFIRMATION ---------------- */}
      {confirmation && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
          <div
            className="animate-fade absolute inset-0 bg-night-950/70 backdrop-blur-sm"
            onClick={closeConfirmation}
            aria-hidden="true"
          />
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirmation-title"
            aria-describedby="confirmation-desc"
            className="animate-rise relative w-full max-w-lg overflow-hidden rounded-t-[1.9rem] bg-sand-50 p-6 text-center shadow-2xl sm:rounded-[1.9rem] sm:p-9"
          >
            <button
              ref={closeRef}
              onClick={closeConfirmation}
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-ink-900/15 text-ink-700 transition hover:bg-sand-100"
              aria-label="Fermer la confirmation"
            >
              <Close className="h-4 w-4" />
            </button>

            <div className="relative mx-auto mt-2 flex h-16 w-16 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-ochre-400/25" aria-hidden="true" />
              <span className="absolute inset-2 rounded-full border border-dashed border-clay-400/50" aria-hidden="true" />
              <span className="relative grid h-11 w-11 place-items-center rounded-full bg-clay-500 text-sand-50">
                <Check className="h-5 w-5" />
              </span>
            </div>

            <p className="eyebrow mt-5 justify-center text-clay-600">
              <Sun className="h-3.5 w-3.5" />
              Demande bien reçue
            </p>
            <h2
              id="confirmation-title"
              className="mx-auto mt-2 max-w-sm font-display text-[1.9rem] leading-[1.1] tracking-[-0.025em] text-ink-900"
            >
              Merci {confirmation.firstName}, c'est noté !
            </h2>
            <p id="confirmation-desc" className="mx-auto mt-3 max-w-sm text-[12.5px] leading-relaxed text-ink-600">
              Votre demande pour{" "}
              <strong className="font-semibold text-ink-900">{confirmation.destination}</strong>{" "}
              a bien pris son envol. Un conseiller vous écrit à{" "}
              <strong className="font-semibold text-ink-900">{confirmation.email}</strong> sous
              24 h ouvrées.
            </p>

            <div className="mx-auto mt-5 flex max-w-xs items-center justify-between gap-3 rounded-xl border border-sand-300 bg-sand-100/70 px-4 py-3 text-left">
              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-ink-500">
                  Référence
                </p>
                <p className="mt-0.5 font-display text-[13px] text-ink-900">
                  {confirmation.reference}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-ink-500">
                  Prochaine étape
                </p>
                <p className="mt-0.5 text-[10.5px] font-medium text-ink-800">Un appel de 20 min</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <button
                onClick={closeConfirmation}
                className="flex-1 rounded-full bg-clay-500 px-4 py-3 text-[12px] font-semibold text-sand-50 transition hover:bg-clay-600"
              >
                Parfait, merci
              </button>
              <button
                onClick={() => {
                  closeConfirmation();
                  navigate("/");
                }}
                className="flex-1 rounded-full border border-ink-900/15 px-4 py-3 text-[12px] font-semibold text-ink-900 transition hover:border-clay-500 hover:text-clay-600"
              >
                Retour à l'accueil
              </button>
            </div>
            <p className="mt-3 text-[9px] text-ink-500">
              Aucun paiement n'est demandé à ce stade. Votre demande est fictive
              dans le cadre de ce site de démonstration.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
