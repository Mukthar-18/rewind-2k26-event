import React, { useMemo, useState } from 'react';
import { NotebookPen, Plus, Save, Search, Trash2 } from 'lucide-react';
import { Language, NoteItem } from '../types';
import { ConfirmDialog, EmptyState } from '../components/ui/Primitives';

interface NotesProps {
  notes: NoteItem[];
  onCreateNote: (note: Omit<NoteItem, 'id' | 'updatedAt'>) => NoteItem;
  onUpdateNote: (id: string, patch: Partial<NoteItem>) => void;
  onDeleteNote: (id: string) => void;
}

const LANGUAGES: Language[] = ['Python', 'JavaScript', 'Java', 'C++'];

export const Notes: React.FC<NotesProps> = ({
  notes,
  onCreateNote,
  onUpdateNote,
  onDeleteNote,
}) => {
  const [selectedId, setSelectedId] = useState<string>(notes[0]?.id || '');
  const [query, setQuery] = useState('');
  const [langFilter, setLangFilter] = useState<'All' | Language>('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((n) => {
      if (langFilter !== 'All' && n.language !== langFilter) return false;
      if (q && !n.title.toLowerCase().includes(q) && !n.content.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [notes, query, langFilter]);

  const activeNote =
    filtered.find((n) => n.id === selectedId) ||
    notes.find((n) => n.id === selectedId) ||
    filtered[0];

  const handleNew = () => {
    const created = onCreateNote({
      title: 'Untitled study note',
      topic: 'General',
      language: 'Python',
      content: '',
    });
    setSelectedId(created.id);
    setQuery('');
    setLangFilter('All');
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            My <span className="gradient-text">Notes</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Keep concise takeaways, code patterns, and exam reminders organized by language.
          </p>
        </div>
        <button
          type="button"
          onClick={handleNew}
          className="btn-premium inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          New Note
        </button>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search note titles or contents..."
            aria-label="Search notes"
            className="glass-card w-full rounded-xl py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 focus:outline-none dark:text-slate-100"
          />
        </div>
        <select
          value={langFilter}
          onChange={(e) => setLangFilter(e.target.value as 'All' | Language)}
          aria-label="Filter notes by language"
          className="glass-card rounded-xl px-3.5 py-2.5 text-sm text-slate-700 focus:border-blue-500 focus:outline-none dark:text-slate-200"
        >
          <option value="All">All languages</option>
          {LANGUAGES.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </div>

      {notes.length === 0 ? (
        <EmptyState
          icon={<NotebookPen className="h-5 w-5" />}
          title="No notes saved yet"
          description="Create your first study note to capture insights from lessons, examples, or practice challenges."
          actionLabel="Create First Note"
          onAction={handleNew}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-5 w-5" />}
          title="No matching notes"
          description="Try clearing your search or choosing another language filter."
          actionLabel="Clear Filters"
          onAction={() => {
            setQuery('');
            setLangFilter('All');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* List */}
          <aside className="space-y-2 lg:col-span-4">
            {filtered.map((note) => {
              const active = activeNote?.id === note.id;
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setSelectedId(note.id)}
                  className={`flex w-full flex-col rounded-2xl border p-4 text-left transition-all duration-200 ${
                    active
                      ? 'border-blue-500 bg-gradient-to-r from-blue-500/12 to-indigo-500/5 shadow-md shadow-blue-500/10 dark:border-blue-400 dark:from-blue-500/20'
                      : 'glass-card glass-card-interactive'
                  }`}
                >
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {note.language} · {note.topic}
                  </p>
                  <p className="mt-1 truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {note.title || 'Untitled note'}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                    {note.content || 'Empty note'}
                  </p>
                  <span className="mt-2 text-[11px] text-slate-400">{note.updatedAt}</span>
                </button>
              );
            })}
          </aside>

          {/* Editor */}
          {activeNote && (
            <section className="glass-card flex flex-col rounded-2xl p-6 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={activeNote.language}
                    onChange={(e) =>
                      onUpdateNote(activeNote.id, { language: e.target.value as Language })
                    }
                    aria-label="Note language"
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={activeNote.topic}
                    onChange={(e) => onUpdateNote(activeNote.id, { topic: e.target.value })}
                    aria-label="Note topic"
                    placeholder="Topic"
                    className="w-36 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                    <Save className="h-3.5 w-3.5" />
                    Saved locally
                  </span>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(activeNote.id)}
                    aria-label="Delete note"
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:border-red-300 hover:text-red-600 dark:border-slate-700 dark:hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <input
                type="text"
                value={activeNote.title}
                onChange={(e) => onUpdateNote(activeNote.id, { title: e.target.value })}
                aria-label="Note title"
                placeholder="Note title..."
                className="mt-4 w-full bg-transparent font-display text-xl font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
              />

              <textarea
                value={activeNote.content}
                onChange={(e) => onUpdateNote(activeNote.id, { content: e.target.value })}
                aria-label="Note content"
                placeholder="Write summaries, syntax tips, or edge cases you want to remember..."
                className="thin-scroll mt-4 min-h-[280px] flex-1 resize-none bg-transparent text-sm leading-7 text-slate-700 placeholder:text-slate-400 focus:outline-none dark:text-slate-200"
              />
            </section>
          )}
        </div>
      )}

      <ConfirmDialog
        open={confirmDeleteId !== null}
        title="Delete this note?"
        description="This action permanently removes the selected note from your local browser library."
        confirmLabel="Delete Note"
        destructive
        onConfirm={() => {
          if (confirmDeleteId) {
            onDeleteNote(confirmDeleteId);
            setConfirmDeleteId(null);
          }
        }}
        onCancel={() => setConfirmDeleteId(null)}
      />
    </div>
  );
};
