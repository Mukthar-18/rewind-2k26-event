import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_DECKS } from '../data/curriculum';
import { QuizDeck } from '../types';
import { CodeBlock } from '../components/ui/Primitives';

interface QuizChallengesProps {
  quizScores: Record<string, number>;
  onFinishQuiz: (deckId: string, scorePct: number, title: string) => void;
}

export const QuizChallenges: React.FC<QuizChallengesProps> = ({
  quizScores,
  onFinishQuiz,
}) => {
  const [activeDeck, setActiveDeck] = useState<QuizDeck | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const startDeck = (deck: QuizDeck) => {
    setActiveDeck(deck);
    setQIdx(0);
    setSelectedOption(null);
    setAnswers({});
    setFinished(false);
  };

  if (activeDeck) {
    const question = activeDeck.questions[qIdx];
    const hasAnswered = selectedOption !== null;
    const isCorrect = selectedOption === question.correctIndex;
    const correctCount = activeDeck.questions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const scorePct = Math.round((correctCount / activeDeck.questions.length) * 100);

    if (finished) {
      return (
        <div className="mx-auto max-w-2xl space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Quiz completed · {activeDeck.language}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
              {scorePct}% Score
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              You answered {correctCount} of {activeDeck.questions.length} questions correctly in{' '}
              <span className="font-medium text-slate-900 dark:text-slate-100">{activeDeck.title}</span>.
            </p>

            <div className="mt-8 space-y-3 text-left">
              {activeDeck.questions.map((q, idx) => {
                const ok = answers[q.id] === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="flex items-start justify-between gap-4 rounded-lg border border-slate-200 p-4 dark:border-slate-800"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {idx + 1}. {q.prompt}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {q.explanation}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-semibold ${
                        ok
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {ok ? 'Correct' : 'Review'}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => startDeck(activeDeck)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
              >
                <RotateCcw className="h-4 w-4" />
                Retry Quiz
              </button>
              <button
                type="button"
                onClick={() => setActiveDeck(null)}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Back to Quiz Decks
              </button>
            </div>
          </section>
        </div>
      );
    }

    const handleSelect = (idx: number) => {
      if (hasAnswered) return;
      setSelectedOption(idx);
      setAnswers((prev) => ({ ...prev, [question.id]: idx }));
    };

    const handleNext = () => {
      if (qIdx < activeDeck.questions.length - 1) {
        setQIdx((i) => i + 1);
        setSelectedOption(null);
      } else {
        const finalAnswers = { ...answers, [question.id]: selectedOption ?? -1 };
        const finalCorrect = activeDeck.questions.filter(
          (q) => finalAnswers[q.id] === q.correctIndex
        ).length;
        const pct = Math.round((finalCorrect / activeDeck.questions.length) * 100);
        onFinishQuiz(activeDeck.id, pct, activeDeck.title);
        setFinished(true);
      }
    };

    const progressPct = Math.round(((qIdx + 1) / activeDeck.questions.length) * 100);

    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setActiveDeck(null)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Exit quiz
          </button>
          <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
            Question {qIdx + 1} of {activeDeck.questions.length}
          </span>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <section key={question.id} className="animate-page-enter glass-card space-y-6 rounded-2xl p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              {activeDeck.title}
            </p>
            <h1 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
              {question.prompt}
            </h1>
          </div>

          {question.code && <CodeBlock code={question.code} />}

          <div className="space-y-2.5">
            {question.options.map((option, idx) => {
              const chosen = selectedOption === idx;
              const isAnswer = idx === question.correctIndex;
              let classes =
                'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
              if (hasAnswered) {
                if (isAnswer) {
                  classes =
                    'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-200';
                } else if (chosen) {
                  classes =
                    'border-red-500 bg-red-50 text-red-900 dark:border-red-500 dark:bg-red-950/40 dark:text-red-200';
                } else {
                  classes = 'border-slate-200 opacity-60 dark:border-slate-800';
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  disabled={hasAnswered}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors ${classes}`}
                >
                  <span>{option}</span>
                  {hasAnswered && isAnswer && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {hasAnswered && chosen && !isAnswer && (
                    <XCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                  )}
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                  : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200'
              }`}
            >
              <p className="font-semibold">
                {isCorrect ? 'Correct answer' : 'Not quite right — review this concept'}
              </p>
              <p className="mt-1 text-xs leading-relaxed">{question.explanation}</p>
            </div>
          )}

          <div className="flex justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              disabled={!hasAnswered}
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-40"
            >
              {qIdx < activeDeck.questions.length - 1 ? 'Next Question' : 'View Summary'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Quiz <span className="gradient-text">Challenges</span>
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          Short diagnostic quizzes with instant explanations to verify understanding before moving on.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {QUIZ_DECKS.map((deck, idx) => {
          const best = quizScores[deck.id];
          return (
            <section
              key={deck.id}
              style={{ animationDelay: `${idx * 55}ms` }}
              className="animate-reveal-up glass-card glass-card-interactive spotlight-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {deck.topic} · {deck.language} · {deck.difficulty}
                </p>
                <h2 className="mt-2.5 text-lg font-semibold text-slate-900 dark:text-white">
                  {deck.title}
                </h2>
                <p className="mt-2 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {deck.questions.length} questions · ~{deck.durationMin} min
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-200/60 pt-4 dark:border-slate-800/70">
                <span className="text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                  {best !== undefined ? (
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Best: {best}%
                    </span>
                  ) : (
                    'Not attempted'
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => startDeck(deck)}
                  className="btn-premium inline-flex items-center gap-1 rounded-xl px-4 py-2 text-sm font-medium"
                >
                  {best !== undefined ? 'Retake' : 'Start Quiz'}
                </button>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
