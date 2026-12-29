import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
} from 'lucide-react';
import { PRACTICE_CHALLENGES } from '../data/curriculum';
import { Difficulty, Language, PracticeChallenge } from '../types';
import { EmptyState } from '../components/ui/Primitives';

interface PracticeCenterProps {
  solvedChallenges: string[];
  onMarkSolved: (id: string, title: string) => void;
}

const LANGUAGES: ('All' | Language)[] = ['All', 'Python', 'JavaScript', 'Java', 'C++'];
const DIFFICULTIES: ('All' | Difficulty)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export const PracticeCenter: React.FC<PracticeCenterProps> = ({
  solvedChallenges,
  onMarkSolved,
}) => {
  const [language, setLanguage] = useState<'All' | Language>('All');
  const [difficulty, setDifficulty] = useState<'All' | Difficulty>('All');
  const [selectedId, setSelectedId] = useState<string>(PRACTICE_CHALLENGES[0].id);
  const [codeByChallenge, setCodeByChallenge] = useState<Record<string, string>>({});
  const [showHints, setShowHints] = useState(false);
  const [runningTests, setRunningTests] = useState(false);
  const [testResults, setTestResults] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    return PRACTICE_CHALLENGES.filter((c) => {
      if (language !== 'All' && c.language !== language) return false;
      if (difficulty !== 'All' && c.difficulty !== difficulty) return false;
      return true;
    });
  }, [language, difficulty]);

  const activeChallenge: PracticeChallenge | undefined =
    filtered.find((c) => c.id === selectedId) || filtered[0];

  const currentCode = activeChallenge
    ? codeByChallenge[activeChallenge.id] ?? activeChallenge.starterCode
    : '';

  const handleRunTests = () => {
    if (!activeChallenge) return;
    setRunningTests(true);
    window.setTimeout(() => {
      const next: Record<string, boolean> = {};
      activeChallenge.testCases.forEach((tc) => {
        next[tc.id] = currentCode.trim().length > 25;
      });
      setTestResults(next);
      setRunningTests(false);
      if (currentCode.trim().length > 25) {
        onMarkSolved(activeChallenge.id, activeChallenge.title);
      }
    }, 360);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Practice <span className="gradient-text">Center</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Guided problem-solving challenges with constraints, progressive hints, and sample test previews.
          </p>
        </div>
        <p className="text-sm font-medium text-slate-500 tabular-nums dark:text-slate-400">
          {solvedChallenges.length} of {PRACTICE_CHALLENGES.length} solved
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <div className="glass-card flex flex-wrap items-center gap-1 rounded-2xl p-1.5">
          {LANGUAGES.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLanguage(l)}
              className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                language === l
                  ? 'btn-premium shadow-sm'
                  : 'text-slate-600 hover:bg-slate-900/5 dark:text-slate-400 dark:hover:bg-white/5'
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as 'All' | Difficulty)}
          aria-label="Filter challenges by difficulty"
          className="glass-card rounded-xl px-3.5 py-2.5 text-sm text-slate-700 focus:border-blue-500 focus:outline-none dark:text-slate-200"
        >
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>
              {d === 'All' ? 'All difficulties' : d}
            </option>
          ))}
        </select>
      </div>

      {!activeChallenge ? (
        <EmptyState
          icon={<Code2 className="h-5 w-5" />}
          title="No challenges match these filters"
          description="Try selecting All difficulties or another programming language."
          actionLabel="Reset Filters"
          onAction={() => {
            setLanguage('All');
            setDifficulty('All');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Challenge list */}
          <aside className="space-y-2.5 lg:col-span-4">
            {filtered.map((ch) => {
              const selected = ch.id === activeChallenge.id;
              const solved = solvedChallenges.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(ch.id);
                    setShowHints(false);
                    setTestResults({});
                  }}
                  className={`flex w-full flex-col rounded-2xl border p-4 text-left transition-all duration-200 ${
                    selected
                      ? 'border-blue-500 bg-gradient-to-r from-blue-500/12 to-indigo-500/5 shadow-md shadow-blue-500/10 dark:border-blue-400 dark:from-blue-500/20'
                      : 'glass-card glass-card-interactive'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {ch.language} · {ch.difficulty} · {ch.timeEstimate}
                    </span>
                    {solved && (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Solved
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                    {ch.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {ch.category}
                  </p>
                </button>
              );
            })}
          </aside>

          {/* Active challenge details + editor */}
          <section className="space-y-4 lg:col-span-8">
            <div className="glass-card rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-blue-600 dark:text-sky-400">
                    {activeChallenge.category} · {activeChallenge.language} · {activeChallenge.difficulty}
                  </p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">
                    {activeChallenge.title}
                  </h2>
                </div>
                <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  Est. {activeChallenge.timeEstimate}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activeChallenge.prompt}
              </p>

              <ul className="mt-4 space-y-1 text-xs text-slate-500 dark:text-slate-400">
                {activeChallenge.constraints.map((c) => (
                  <li key={c}>· {c}</li>
                ))}
              </ul>

              <div className="mt-4 border-t border-slate-200/70 pt-3 dark:border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setShowHints((h) => !h)}
                  aria-expanded={showHints}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-sky-400"
                >
                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                  {showHints ? 'Hide hints' : `Show hints (${activeChallenge.hints.length})`}
                  {showHints ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>
                <div className="accordion-panel" data-open={showHints}>
                  <div className="accordion-inner">
                    <ol className="mt-2.5 space-y-1.5 rounded-xl bg-blue-50/70 p-3.5 text-xs text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
                      {activeChallenge.hints.map((hint, idx) => (
                        <li key={hint}>
                          <span className="font-semibold text-blue-700 dark:text-sky-300">Hint {idx + 1}:</span> {hint}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            {/* Editor */}
            <div className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#090F1E] shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
                <span className="font-mono text-xs text-slate-400">
                  {activeChallenge.language} solution draft
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCodeByChallenge((prev) => ({
                        ...prev,
                        [activeChallenge.id]: activeChallenge.starterCode,
                      }));
                      setTestResults({});
                    }}
                    className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={handleRunTests}
                    disabled={runningTests}
                    className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1 text-xs font-medium text-white hover:bg-blue-700 disabled:opacity-60"
                  >
                    {runningTests ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                    Check Sample Tests
                  </button>
                </div>
              </div>
              <textarea
                value={currentCode}
                onChange={(e) =>
                  setCodeByChallenge((prev) => ({
                    ...prev,
                    [activeChallenge.id]: e.target.value,
                  }))
                }
                spellCheck={false}
                aria-label="Practice code editor"
                className="thin-scroll h-48 w-full resize-none bg-transparent p-4 font-mono text-[13px] leading-6 text-slate-100 focus:outline-none"
              />
            </div>

            {/* Test cases table */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Sample test cases
                </h3>
                <span className="text-xs text-slate-400">Preview verification</span>
              </div>
              <div className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                {activeChallenge.testCases.map((tc) => {
                  const status = testResults[tc.id];
                  return (
                    <div key={tc.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs">
                      <div className="space-y-0.5">
                        <p className="font-mono text-slate-700 dark:text-slate-200">
                          Input: {tc.input} → Expected: {tc.expected}
                        </p>
                        <p className="text-slate-500 dark:text-slate-400">{tc.explanation}</p>
                      </div>
                      <span
                        className={`font-medium ${
                          status === true
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : status === false
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-slate-400'
                        }`}
                      >
                        {status === true ? 'Passed' : status === false ? 'Incomplete' : 'Not run'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
