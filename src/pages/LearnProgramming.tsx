import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  NotebookPen,
  Search,
} from 'lucide-react';
import { LESSONS } from '../data/curriculum';
import { Difficulty, Language, Lesson, PageId } from '../types';
import { CodeBlock, EmptyState, SkeletonGrid } from '../components/ui/Primitives';

interface LearnProgrammingProps {
  selectedLessonId?: string;
  onSelectLesson: (id?: string) => void;
  completedLessons: string[];
  onToggleComplete: (lesson: Lesson) => void;
  isBookmarked: (itemId: string) => boolean;
  onToggleBookmark: (lesson: Lesson) => void;
  onSaveNoteFromLesson: (lesson: Lesson) => void;
  onNavigate: (page: PageId, context?: { exampleId?: string }) => void;
}

const CATEGORIES = ['All', 'Foundations', 'Control Flow', 'Data Structures', 'Algorithms', 'Object-Oriented'];
const LANGUAGES: ('All' | Language)[] = ['All', 'Python', 'JavaScript', 'Java', 'C++'];
const DIFFICULTIES: ('All' | Difficulty)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export const LearnProgramming: React.FC<LearnProgrammingProps> = ({
  selectedLessonId,
  onSelectLesson,
  completedLessons,
  onToggleComplete,
  isBookmarked,
  onToggleBookmark,
  onSaveNoteFromLesson,
  onNavigate,
}) => {
  const [category, setCategory] = useState('All');
  const [language, setLanguage] = useState<'All' | Language>('All');
  const [difficulty, setDifficulty] = useState<'All' | Difficulty>('All');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const activeLesson = LESSONS.find((l) => l.id === selectedLessonId);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LESSONS.filter((l) => {
      if (category !== 'All' && l.category !== category) return false;
      if (language !== 'All' && l.language !== language) return false;
      if (difficulty !== 'All' && l.difficulty !== difficulty) return false;
      if (q && !l.title.toLowerCase().includes(q) && !l.summary.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [category, language, difficulty, query]);

  const simulateFilterChange = (fn: () => void) => {
    setLoading(true);
    fn();
    window.setTimeout(() => setLoading(false), 180);
  };

  if (activeLesson) {
    const done = completedLessons.includes(activeLesson.id);
    const saved = isBookmarked(activeLesson.id);
    return (
      <article className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectLesson(undefined)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all lessons
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSaveNoteFromLesson(activeLesson)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <NotebookPen className="h-4 w-4" />
              Save to Notes
            </button>
            <button
              type="button"
              onClick={() => onToggleBookmark(activeLesson)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                saved
                  ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <Bookmark className="h-4 w-4" />
              {saved ? 'Bookmarked' : 'Bookmark'}
            </button>
            <button
              type="button"
              onClick={() => onToggleComplete(activeLesson)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                done
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {done ? 'Completed' : 'Mark Complete'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="glass-card space-y-6 rounded-2xl p-6 sm:p-8 lg:col-span-8">
            <header className="border-b border-slate-200/70 pb-5 dark:border-slate-800/80">
              <p className="text-xs font-medium text-blue-600 dark:text-sky-400">
                {activeLesson.category} · {activeLesson.language} · {activeLesson.difficulty} · {activeLesson.durationMin} min
              </p>
              <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {activeLesson.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {activeLesson.summary}
              </p>
            </header>

            {activeLesson.sections.map((section, idx) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {idx + 1}. {section.heading}
                </h2>
                <p className="max-w-3xl text-[15px] leading-7 text-slate-600 dark:text-slate-300">
                  {section.body}
                </p>
                {section.code && <CodeBlock code={section.code} />}
                {section.takeaway && (
                  <p className="rounded-xl border border-blue-200/70 bg-blue-50/70 px-4 py-3 text-sm text-slate-700 dark:border-blue-500/25 dark:bg-blue-950/30 dark:text-slate-200">
                    <span className="font-semibold text-blue-700 dark:text-sky-300">Key takeaway: </span>
                    {section.takeaway}
                  </p>
                )}
              </section>
            ))}
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="glass-card rounded-2xl p-5">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Learning objectives
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                {activeLesson.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeLesson.exampleId && (
              <div className="glass-card rounded-2xl p-5">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Hands-on next steps
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Reinforce this lesson by inspecting every line or running the paired code example.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('explain', { exampleId: activeLesson.exampleId })}
                    className="btn-premium inline-flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium"
                  >
                    Line-by-Line Explanation
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('workspace', { exampleId: activeLesson.exampleId })}
                    className="inline-flex items-center justify-between rounded-xl border border-slate-200/80 bg-white/70 px-4 py-2.5 text-sm font-medium text-slate-700 transition-all hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                  >
                    Open in Code Workspace
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      </article>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Learn <span className="gradient-text">Programming</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Structured lessons focused on clear mental models, readable examples, and common beginner pitfalls.
          </p>
        </div>
        <p className="text-sm font-medium text-slate-500 tabular-nums dark:text-slate-400">
          {completedLessons.length} of {LESSONS.length} completed
        </p>
      </header>

      {/* Topic Category Tabs */}
      <div className="glass-card flex flex-wrap items-center gap-1 rounded-2xl p-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => simulateFilterChange(() => setCategory(cat))}
            className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
              category === cat
                ? 'btn-premium shadow-sm'
                : 'text-slate-600 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search & Secondary Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lesson titles or concepts..."
            aria-label="Search lessons"
            className="glass-card w-full rounded-xl py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 focus:outline-none dark:text-slate-100"
          />
        </div>
        <select
          value={language}
          onChange={(e) => simulateFilterChange(() => setLanguage(e.target.value as 'All' | Language))}
          aria-label="Filter by language"
          className="glass-card rounded-xl px-3.5 py-2.5 text-sm text-slate-700 focus:border-blue-500 focus:outline-none dark:text-slate-200"
        >
          {LANGUAGES.map((l) => (
            <option key={l} value={l}>
              {l === 'All' ? 'All languages' : l}
            </option>
          ))}
        </select>
        <select
          value={difficulty}
          onChange={(e) => simulateFilterChange(() => setDifficulty(e.target.value as 'All' | Difficulty))}
          aria-label="Filter by difficulty"
          className="glass-card rounded-xl px-3.5 py-2.5 text-sm text-slate-700 focus:border-blue-500 focus:outline-none dark:text-slate-200"
        >
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>
              {d === 'All' ? 'All levels' : d}
            </option>
          ))}
        </select>
      </div>

      {/* Lessons Grid / Loading / Empty */}
      {loading ? (
        <SkeletonGrid count={3} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-5 w-5" />}
          title="No matching lessons"
          description="Try clearing your search query or switching to a broader category or language."
          actionLabel="Reset Filters"
          onAction={() => {
            setCategory('All');
            setLanguage('All');
            setDifficulty('All');
            setQuery('');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((lesson, idx) => {
            const done = completedLessons.includes(lesson.id);
            const saved = isBookmarked(lesson.id);
            return (
              <div
                key={lesson.id}
                style={{ animationDelay: `${idx * 45}ms` }}
                className="animate-reveal-up glass-card glass-card-interactive spotlight-card group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {lesson.category} · {lesson.language}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(lesson)}
                      aria-label={saved ? 'Remove bookmark' : 'Bookmark lesson'}
                      className={`rounded-lg p-1.5 transition-all ${
                        saved
                          ? 'text-blue-600 dark:text-sky-400'
                          : 'text-slate-400 hover:bg-slate-900/5 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-slate-200'
                      }`}
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>
                  </div>
                  <h2 className="mt-2.5 text-lg font-semibold leading-snug text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-sky-300">
                    {lesson.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {lesson.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/60 pt-4 dark:border-slate-800/70">
                  <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    {done ? (
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        Completed · {lesson.durationMin} min
                      </span>
                    ) : (
                      `${lesson.difficulty} · ${lesson.durationMin} min`
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectLesson(lesson.id)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 transition-transform group-hover:translate-x-0.5 hover:text-blue-700 dark:text-sky-400"
                  >
                    Read
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
