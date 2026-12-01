import { useMemo, useState } from "react";
import { destinations, formatPrice, getDestination } from "../data/destinations";
import { ArrowLeft, ArrowRight, Compass, Sparkle, Star } from "./Icons";

interface QuizOption {
  label: string;
  hint: string;
  scores: Record<string, number>;
}

interface Question {
  title: string;
  options: QuizOption[];
}

const questions: Question[] = [
  {
    title: "Quel paysage vous fait lever les yeux ?",
    options: [
      {
        label: "Des dunes à perte de vue",
        hint: "Le silence, le sable chaud",
        scores: { merzouga: 3, agafay: 2 },
      },
      {
        label: "Des ruelles pleines d'épices",
        hint: "Médinas, artisans, toits-terrasses",
        scores: { marrakech: 3, essaouira: 2 },
      },
      {
        label: "Un ciel à percer doucement",
        hint: "Voler au tout premier rayon",
        scores: { cappadoce: 3, merzouga: 1 },
      },
      {
        label: "La pierre dorée et le vent",
        hint: "Kasbahs, palmeraies, ocres",
        scores: { "ait-ben-haddou": 3, agafay: 1 },
      },
    ],
  },
  {
    title: "À quel rythme voulez-vous respirer ?",
    options: [
      {
        label: "Tôt le matin, toujours",
        hint: "Les aubes discrètes, avant les autres",
        scores: { merzouga: 3, cappadoce: 2 },
      },
      {
        label: "Flâner, goûter, recommencer",
        hint: "Le hasard fait de bons itinéraires",
        scores: { marrakech: 3, essaouira: 1 },
      },
      {
        label: "Trois jours sans montre",
        hint: "Lentement, vraiment lentement",
        scores: { agafay: 3, essaouira: 2 },
      },
      {
        label: "Comprendre, apprendre, partager",
        hint: "Les histoires valent le détour",
        scores: { "ait-ben-haddou": 3, marrakech: 1 },
      },
    ],
  },
  {
    title: "Qui part avec vous ?",
    options: [
      {
        label: "À deux, sans se presser",
        hint: "Une bulle à deux voix",
        scores: { cappadoce: 2, "ait-ben-haddou": 1, essaouira: 1 },
      },
      {
        label: "En famille, grand format",
        hint: "Des étoiles plein les yeux",
        scores: { marrakech: 2, essaouira: 2, merzouga: 1 },
      },
      {
        label: "En solo, avec mon carnet",
        hint: "Le luxe de se retrouver",
        scores: { merzouga: 2, "ait-ben-haddou": 2 },
      },
      {
        label: "À plusieurs, pour rire fort",
        hint: "Le feu, la musique, les souvenirs",
        scores: { agafay: 3, merzouga: 1 },
      },
    ],
  },
];

interface QuizProps {
  onDiscover: (destinationId: string) => void;
  onContact: (destinationName: string) => void;
}

export function Quiz({ onDiscover, onContact }: QuizProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null]);

  const result = useMemo(() => {
    if (step < questions.length) return null;
    const totals: Record<string, number> = Object.fromEntries(
      destinations.map((destination) => [destination.id, 0])
    );

    answers.forEach((answerIndex, questionIndex) => {
      if (answerIndex === null) return;
      const scores = questions[questionIndex].options[answerIndex].scores;
      Object.entries(scores).forEach(([id, points]) => {
        totals[id] = (totals[id] ?? 0) + points;
      });
    });

    const [winnerId, winnerPoints] = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];
    const destination = getDestination(winnerId) ?? destinations[0];
    const match = Math.min(99, Math.round(82 + (winnerPoints / (questions.length * 3)) * 17));
    return { ...destination, match };
  }, [answers, step]);

  const selectOption = (optionIndex: number) => {
    const next = [...answers];
    next[step] = optionIndex;
    setAnswers(next);
    setStep((current) => Math.min(current + 1, questions.length));
  };

  const restart = () => {
    setAnswers([null, null, null]);
    setStep(0);
  };

  const progress = step >= questions.length ? 100 : ((step + 1) / questions.length) * 100;
  const question = step < questions.length ? questions[step] : null;

  return (
    <div className="relative rounded-[1.75rem] border border-sand-300/70 bg-sand-50 p-5 text-ink-900 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.65)] sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-clay-500/10 text-clay-600">
            <Compass className="h-[18px] w-[18px]" />
          </span>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-clay-600">
              Le Compas d'Odyssée
            </p>
            <p className="text-[10.5px] text-ink-500">Votre voyage, en trois questions</p>
          </div>
        </div>
        <span className="shrink-0 font-display text-xs tabular-nums text-ink-500">
          {step < questions.length ? `0${step + 1} / 0${questions.length}` : "Résultat"}
        </span>
      </div>

      <div
        className="mt-4 h-1 w-full overflow-hidden rounded-full bg-sand-200"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progression du test"
      >
        <div
          className="h-full rounded-full bg-clay-500 transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div key={step} className="animate-rise" aria-live="polite">
        {question ? (
          <>
            <h3 className="mt-6 max-w-lg font-display text-[1.65rem] leading-[1.12] tracking-[-0.02em] sm:text-[1.9rem]">
              {question.title}
            </h3>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {question.options.map((option, index) => (
                <button
                  key={option.label}
                  onClick={() => selectOption(index)}
                  className="group flex min-h-[82px] flex-col justify-between rounded-2xl border border-sand-300/80 bg-white/55 p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-clay-400/80 hover:bg-white hover:shadow-[0_14px_30px_-22px_rgba(42,29,21,0.5)]"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="font-display text-[1.02rem] leading-[1.2] text-ink-900">
                      {option.label}
                    </span>
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ink-900/15 text-ink-500 transition-colors duration-300 group-hover:border-clay-500 group-hover:bg-clay-500 group-hover:text-sand-50">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </span>
                  <span className="mt-2 block text-[10.5px] leading-snug text-ink-500">
                    {option.hint}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                onClick={() => setStep((current) => Math.max(0, current - 1))}
                disabled={step === 0}
                className="flex items-center gap-1.5 text-[11px] font-medium text-ink-500 transition hover:text-clay-600 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Précédent
              </button>
              <p className="text-[10px] italic text-ink-500">
                Aucune bonne ou mauvaise réponse.
              </p>
            </div>
          </>
        ) : (
          result && (
            <div>
              <p className="eyebrow mt-6 text-clay-600">
                <Sparkle className="h-3.5 w-3.5" /> Votre boussole pointe vers
              </p>
              <div className="mt-4 flex flex-col gap-4 sm:flex-row">
                <img
                  src={result.image}
                  alt={`${result.name}, ${result.country}`}
                  className="h-40 w-full rounded-2xl object-cover object-[center_62%] sm:h-auto sm:w-[7.5rem] sm:shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-display text-[13px] italic text-clay-600">{result.persona}</p>
                  <h3 className="mt-0.5 font-display text-[2rem] leading-none tracking-[-0.03em]">
                    {result.name}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-ink-500">
                    {result.tagline}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-sand-100 px-2.5 py-1 text-[10px] font-medium text-ink-700">
                      {result.duration}
                    </span>
                    <span className="rounded-full bg-sand-100 px-2.5 py-1 text-[10px] font-medium text-ink-700">
                      dès {formatPrice(result.price)} € / pers.
                    </span>
                    <span className="flex items-center gap-1 rounded-full bg-ochre-400/15 px-2.5 py-1 text-[10px] font-medium text-ochre-600">
                      <Star className="h-2.5 w-2.5" />
                      Affinité {result.match} %
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <button
                  onClick={() => onDiscover(result.id)}
                  className="group flex flex-1 items-center justify-center gap-2 rounded-full bg-clay-500 px-4 py-3 text-[12px] font-semibold text-sand-50 transition hover:bg-clay-600"
                >
                  Découvrir l'itinéraire
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  onClick={() => onContact(result.name)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-ink-900/20 px-4 py-3 text-[12px] font-semibold text-ink-900 transition hover:border-clay-500 hover:text-clay-600"
                >
                  Parler à un conseiller
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-sand-200 pt-3.5">
                <p className="text-[10px] italic text-ink-500">
                  Votre destination ne vous surprend pas ? C'est peut-être un signe.
                </p>
                <button
                  onClick={restart}
                  className="shrink-0 text-[10.5px] font-semibold text-clay-600 underline decoration-clay-300 underline-offset-4 transition hover:text-clay-700"
                >
                  Refaire le test
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
