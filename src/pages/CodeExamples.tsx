import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  FileCode2,
  ListChecks,
  Search,
  Terminal,
} from 'lucide-react';
import { CODE_EXAMPLES } from '../data/curriculum';
import { CodeExample, Language, PageId } from '../types';
import { CodeBlock, EmptyState } from '../components/ui/Primitives';

interface CodeExamplesProps {
  isBookmarked: (itemId: string) => boolean;
  onToggleBookmark: (example: CodeExample) => void;
  onNavigate: (page: PageId, context?: { exampleId?: string }) => void;
}

const LANGUAGES: ('All' | Language)[] = ['All', 'Python', 'JavaScript', 'Java', 'C++'];

export const CodeExamples: React.FC<CodeExamplesProps> = ({
  isBookmarked,
  onToggleBookmark,
  onNavigate,
}) => {
  const [language, setLanguage] = useState<'All' | Language>('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<CodeExample>(CODE_EXAMPLES[0]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CODE_EXAMPLES.filter((ex) => {
      if (language !== 'All' && ex.language !== language) return false;
      if (
        q &&
        !ex.title.toLowerCase().includes(q) &&
        !ex.description.toLowerCase().includes(q) &&
        !ex.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [language, query]);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Code <span className="gradient-text">Examples</span>
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          Curated, annotated programs ready to open in the workspace or trace line by line.
        </p>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="glass-card flex flex-wrap items-center gap-1 rounded-2xl p-1.5">
          {LANGUAGES.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLanguage(lang)}
              className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                language === lang
                  ? 'btn-premium shadow-sm'
                  : 'text-slate-600 hover:bg-slate-900/5 dark:text-slate-400 dark:hover:bg-white/5'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter examples..."
            aria-label="Filter code examples"
            className="glass-card w-full rounded-xl py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 focus:outline-none dark:text-slate-100"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<FileCode2 className="h-5 w-5" />}
          title="No examples match your filter"
          description="Try another language or clear the search field to browse all code examples."
          actionLabel="Show All Examples"
          onAction={() => {
            setLanguage('All');
            setQuery('');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Example list */}
          <div className="space-y-3 lg:col-span-5">
            {filtered.map((ex) => {
              const active = selected?.id === ex.id;
              const saved = isBookmarked(ex.id);
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setSelected(ex)}
                  className={`flex w-full flex-col rounded-2xl border p-4 text-left transition-all duration-200 ${
                    active
                      ? 'border-blue-500 bg-gradient-to-r from-blue-500/12 to-indigo-500/5 shadow-md shadow-blue-500/10 dark:border-blue-400 dark:from-blue-500/20'
                      : 'glass-card glass-card-interactive'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {ex.language} · {ex.category} · {ex.difficulty}
                    </span>
                    {saved && <Bookmark className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />}
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                    {ex.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {ex.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Preview pane */}
          <section className="glass-card flex flex-col rounded-2xl p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/70 pb-4 dark:border-slate-800/80">
              <div>
                <p className="text-xs font-medium text-blue-600 dark:text-sky-400">
                  {selected.language} · {selected.difficulty} · {selected.lines.length} explained lines
                </p>
                <h2 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">
                  {selected.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onToggleBookmark(selected)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-all ${
                  isBookmarked(selected.id)
                    ? 'border-blue-500 bg-blue-500/10 text-blue-700 dark:border-blue-400 dark:text-sky-300'
                    : 'border-slate-200/80 bg-white/70 text-slate-700 hover:bg-white dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                {isBookmarked(selected.id) ? 'Saved' : 'Save'}
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {selected.explanationSummary}
            </p>

            <div className="mt-4">
              <CodeBlock code={selected.code} maxHeight="max-h-72" />
            </div>

            <div className="mt-4 rounded-xl border border-slate-200/70 bg-slate-100/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Sample output</p>
              <pre className="mt-1 font-mono text-xs text-slate-800 dark:text-slate-200">
                {selected.expectedOutput}
              </pre>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('explain', { exampleId: selected.id })}
                className="btn-premium inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium"
              >
                <ListChecks className="h-4 w-4" />
                Explain Line-by-Line
              </button>
              <button
                type="button"
                onClick={() => onNavigate('workspace', { exampleId: selected.id })}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/75 px-4 py-2.5 text-sm font-medium text-slate-700 transition-all hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
              >
                <Terminal className="h-4 w-4" />
                Open in Workspace
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
