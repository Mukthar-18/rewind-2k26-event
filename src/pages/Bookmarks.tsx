import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { BookmarkItem, PageId } from '../types';
import { ConfirmDialog, EmptyState } from '../components/ui/Primitives';

interface BookmarksProps {
  bookmarks: BookmarkItem[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onNavigate: (page: PageId, context?: { lessonId?: string; exampleId?: string }) => void;
}

const TYPES = ['all', 'lesson', 'example', 'explanation'] as const;

export const Bookmarks: React.FC<BookmarksProps> = ({
  bookmarks,
  onRemove,
  onClearAll,
  onNavigate,
}) => {
  const [filterType, setFilterType] = useState<(typeof TYPES)[number]>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const filtered = useMemo(() => {
    if (filterType === 'all') return bookmarks;
    return bookmarks.filter((b) => b.type === filterType);
  }, [bookmarks, filterType]);

  const openItem = (bm: BookmarkItem) => {
    if (bm.type === 'lesson') {
      onNavigate('learn', { lessonId: bm.itemId });
    } else if (bm.type === 'example') {
      onNavigate('workspace', { exampleId: bm.itemId });
    } else {
      onNavigate('explain', { exampleId: bm.itemId });
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            <span className="gradient-text">Bookmarks</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Quick access to lessons, code examples, and explanations you saved for later review.
          </p>
        </div>

        {bookmarks.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="glass-card inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-red-300 hover:text-red-600 dark:text-slate-300"
          >
            <Trash2 className="h-4 w-4" />
            Clear All
          </button>
        )}
      </header>

      <div className="glass-card flex w-fit flex-wrap items-center gap-1 rounded-2xl p-1.5">
        {TYPES.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilterType(t)}
            className={`rounded-xl px-3.5 py-1.5 text-sm font-medium capitalize transition-all duration-200 whitespace-nowrap ${
              filterType === t
                ? 'btn-premium shadow-sm'
                : 'text-slate-600 hover:bg-slate-900/5 dark:text-slate-400 dark:hover:bg-white/5'
            }`}
          >
            {t === 'all' ? `All (${bookmarks.length})` : t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Bookmark className="h-5 w-5" />}
          title={bookmarks.length === 0 ? 'No bookmarks yet' : 'Nothing saved in this category'}
          description={
            bookmarks.length === 0
              ? 'Save lessons from Learn Programming or snippets from Code Examples to revisit them quickly.'
              : 'Switch to All to see your other saved items.'
          }
          actionLabel={bookmarks.length === 0 ? 'Explore Lessons' : 'Show All Bookmarks'}
          onAction={() => {
            if (bookmarks.length === 0) onNavigate('learn');
            else setFilterType('all');
          }}
        />
      ) : (
        <div className="glass-card overflow-hidden rounded-2xl">
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.map((bm) => (
              <li
                key={bm.id}
                className="flex flex-col justify-between gap-3 px-6 py-4 transition-colors hover:bg-slate-50 sm:flex-row sm:items-center dark:hover:bg-slate-800/40"
              >
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 capitalize dark:text-slate-400">
                    {bm.type} · {bm.language} · Saved {bm.savedAt}
                  </p>
                  <p className="mt-1 truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {bm.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {bm.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openItem(bm)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700"
                  >
                    Open
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemove(bm.id)}
                    aria-label={`Remove bookmark ${bm.title}`}
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:border-red-300 hover:text-red-600 dark:border-slate-700 dark:hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ConfirmDialog
        open={confirmClear}
        title="Clear all bookmarks?"
        description="This removes every saved lesson, example, and explanation from your bookmarks list."
        confirmLabel="Clear All"
        destructive
        onConfirm={() => {
          onClearAll();
          setConfirmClear(false);
        }}
        onCancel={() => setConfirmClear(false)}
      />
    </div>
  );
};
