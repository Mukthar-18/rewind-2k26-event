import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Play,
  Terminal,
} from 'lucide-react';
import { CODE_EXAMPLES } from '../data/curriculum';
import { CodeExample, PageId } from '../types';

interface LineByLineProps {
  initialExampleId?: string;
  isBookmarked: (itemId: string) => boolean;
  onToggleBookmark: (example: CodeExample) => void;
  onNavigate: (page: PageId, context?: { exampleId?: string }) => void;
}

export const LineByLine: React.FC<LineByLineProps> = ({
  initialExampleId,
  isBookmarked,
  onToggleBookmark,
  onNavigate,
}) => {
  const initial = CODE_EXAMPLES.find((e) => e.id === initialExampleId) || CODE_EXAMPLES[0];
  const [selectedId, setSelectedId] = useState(initial.id);
  const example = CODE_EXAMPLES.find((e) => e.id === selectedId) || CODE_EXAMPLES[0];
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (initialExampleId) {
      const found = CODE_EXAMPLES.find((e) => e.id === initialExampleId);
      if (found) {
        setSelectedId(found.id);
        setActiveIdx(0);
      }
    }
  }, [initialExampleId]);

  const currentLine = example.lines[activeIdx] || example.lines[0];
  const progress = Math.round(((activeIdx + 1) / example.lines.length) * 100);
  const saved = isBookmarked(example.id);

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Line-by-Line <span className="gradient-text">Explanation</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Select any line of code or step sequentially to see its purpose, underlying concept, and common pitfalls.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedId}
            onChange={(e) => {
              setSelectedId(e.target.value);
              setActiveIdx(0);
            }}
            aria-label="Select example to explain"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {CODE_EXAMPLES.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.language} — {ex.title}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => onToggleBookmark(example)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium ${
              saved
                ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <Bookmark className="h-4 w-4" />
            {saved ? 'Saved' : 'Bookmark'}
          </button>
        </div>
      </header>

      {/* Progress Strip */}
      <div className="flex items-center gap-4">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
          Line {activeIdx + 1} of {example.lines.length} ({progress}%)
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Interactive Code Reader */}
        <section className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#090F1E] shadow-xl lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-800/90 px-4 py-3 text-xs text-slate-400">
            <span>{example.title}</span>
            <span>{example.language} · Click any line</span>
          </div>
          <div className="thin-scroll overflow-x-auto py-3">
            {example.lines.map((line, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={`${example.id}-${line.lineNumber}`}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex w-full items-start px-4 py-1 text-left font-mono text-[13px] leading-6 transition-all duration-150 ${
                    selected
                      ? 'bg-gradient-to-r from-blue-500/30 via-indigo-500/15 to-transparent text-white'
                      : 'text-slate-300 hover:bg-white/[0.04]'
                  }`}
                >
                  <span
                    className={`mr-4 w-6 shrink-0 select-none text-right tabular-nums ${
                      selected ? 'font-semibold text-sky-300' : 'text-slate-500'
                    }`}
                  >
                    {line.lineNumber}
                  </span>
                  <span className="whitespace-pre">{line.text || ' '}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Detailed Explanation Card */}
        <aside className="glass-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
          <div key={`${example.id}-${currentLine.lineNumber}`} className="animate-page-enter space-y-4">
            <p className="text-xs font-medium text-blue-600 dark:text-sky-400">
              Line {currentLine.lineNumber} · {currentLine.concept}
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              {currentLine.title}
            </h2>

            <pre className="overflow-x-auto rounded-xl bg-slate-900 px-3.5 py-2.5 font-mono text-xs text-sky-200 dark:bg-slate-950/80">
              {currentLine.text || '(blank separator line)'}
            </pre>

            <p className="text-[15px] leading-7 text-slate-600 dark:text-slate-300">
              {currentLine.explanation}
            </p>

            {currentLine.pitfall && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/80 p-3.5 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <p className="font-semibold">Beginner pitfall</p>
                  <p className="mt-0.5 text-xs leading-relaxed">{currentLine.pitfall}</p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 space-y-3 border-t border-slate-200/70 pt-5 dark:border-slate-800/80">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={activeIdx === 0}
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/70 px-3.5 py-2 text-sm font-medium text-slate-700 transition-all hover:bg-white disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </button>
              <button
                type="button"
                disabled={activeIdx >= example.lines.length - 1}
                onClick={() => setActiveIdx((i) => Math.min(example.lines.length - 1, i + 1))}
                className="btn-premium inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium disabled:opacity-40"
              >
                Next Line
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('workspace', { exampleId: example.id })}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              >
                <Terminal className="h-3.5 w-3.5" />
                Edit in Workspace
              </button>
              <span className="text-xs text-slate-300 dark:text-slate-700">·</span>
              <button
                type="button"
                onClick={() => onNavigate('visualizer')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              >
                <Play className="h-3.5 w-3.5" />
                Visual Execution
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
