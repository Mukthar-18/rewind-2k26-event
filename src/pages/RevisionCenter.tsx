import React, { useState } from 'react';
import { CheckCircle2, Eye, RotateCcw } from 'lucide-react';
import { RevisionCard } from '../types';
import { CodeBlock } from '../components/ui/Primitives';

interface RevisionCenterProps {
  cards: RevisionCard[];
  onRateCard: (id: string, rating: 'again' | 'hard' | 'good' | 'easy') => void;
  onResetSession: () => void;
}

export const RevisionCenter: React.FC<RevisionCenterProps> = ({
  cards,
  onRateCard,
  onResetSession,
}) => {
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const pendingCards = cards.filter((c) => !c.lastRating || c.lastRating === 'again');
  const reviewedCount = cards.filter((c) => c.lastRating && c.lastRating !== 'again').length;
  const activeCard = pendingCards[idx % Math.max(1, pendingCards.length)];

  const handleRate = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    if (!activeCard) return;
    onRateCard(activeCard.id, rating);
    setRevealed(false);
    setIdx((prev) => (rating === 'again' ? prev + 1 : 0));
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Revision <span className="gradient-text">Center</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Active-recall flashcards focused on edge cases, syntax rules, and algorithm invariants.
          </p>
        </div>
        <p className="text-sm font-medium text-slate-500 tabular-nums dark:text-slate-400">
          {reviewedCount} of {cards.length} reviewed
        </p>
      </header>

      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
          style={{ width: `${Math.round((reviewedCount / Math.max(1, cards.length)) * 100)}%` }}
        />
      </div>

      {pendingCards.length === 0 ? (
        <section className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            All revision cards completed
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            You have reviewed every card in today&apos;s queue. Reset anytime for another quick pass.
          </p>
          <button
            type="button"
            onClick={() => {
              onResetSession();
              setIdx(0);
              setRevealed(false);
            }}
            className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <RotateCcw className="h-4 w-4" />
            Review Again
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section key={activeCard.id} className="animate-page-enter glass-card flex min-h-[340px] flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-8">
            <div className="space-y-4">
              <p className="text-xs font-medium text-blue-600 dark:text-sky-400">
                {activeCard.topic} · {activeCard.language} · {activeCard.dueLabel}
              </p>
              <h2 className="font-display text-xl font-semibold leading-snug text-slate-900 dark:text-white sm:text-2xl">
                {activeCard.question}
              </h2>
              {activeCard.codeSnippet && <CodeBlock code={activeCard.codeSnippet} />}

              {revealed && (
                <div className="animate-reveal-up rounded-2xl border border-emerald-200/80 bg-emerald-50/90 p-4 text-sm leading-relaxed text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/35 dark:text-emerald-100">
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    Answer
                  </p>
                  <p className="mt-1">{activeCard.answer}</p>
                </div>
              )}
            </div>

            <div className="mt-8 border-t border-slate-200/70 pt-5 dark:border-slate-800/80">
              {!revealed ? (
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="btn-premium inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium sm:w-auto"
                >
                  <Eye className="h-4 w-4" />
                  Reveal Answer
                </button>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    How confidently did you recall this?
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <button
                      type="button"
                      onClick={() => handleRate('again')}
                      className="rounded-xl border border-red-200 bg-red-50/90 px-3 py-2 text-sm font-medium text-red-700 transition-transform hover:-translate-y-0.5 hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
                    >
                      Again
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRate('hard')}
                      className="rounded-xl border border-amber-200 bg-amber-50/90 px-3 py-2 text-sm font-medium text-amber-800 transition-transform hover:-translate-y-0.5 hover:bg-amber-100 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300"
                    >
                      Hard
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRate('good')}
                      className="rounded-xl border border-blue-200 bg-blue-50/90 px-3 py-2 text-sm font-medium text-blue-700 transition-transform hover:-translate-y-0.5 hover:bg-blue-100 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300"
                    >
                      Good
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRate('easy')}
                      className="rounded-xl border border-emerald-200 bg-emerald-50/90 px-3 py-2 text-sm font-medium text-emerald-700 transition-transform hover:-translate-y-0.5 hover:bg-emerald-100 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                    >
                      Easy
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Upcoming Queue */}
          <aside className="glass-card rounded-2xl p-5 lg:col-span-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Deck queue ({cards.length})
            </h3>
            <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
              {cards.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                  <span className="truncate text-slate-700 dark:text-slate-300">
                    {c.topic} · {c.language}
                  </span>
                  <span
                    className={`shrink-0 font-medium capitalize ${
                      c.lastRating === 'easy' || c.lastRating === 'good'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : c.lastRating === 'hard'
                        ? 'text-amber-600 dark:text-amber-400'
                        : c.lastRating === 'again'
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-slate-400'
                    }`}
                  >
                    {c.lastRating || 'Pending'}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      )}
    </div>
  );
};
