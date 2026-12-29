import React, { useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  Bookmark,
  BookOpen,
  Code2,
  FileCode2,
  HelpCircle,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  MessageSquareText,
  Moon,
  NotebookPen,
  Play,
  RotateCcw,
  Search,
  Sun,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { CODE_EXAMPLES, LESSONS, PRACTICE_CHALLENGES } from '../data/curriculum';
import { PageId, StudentProfile } from '../types';
import { AmbientBackground, CursorGlow, MagneticButton } from './ui/Motion';

interface NavGroup {
  label: string;
  items: { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'progress', label: 'Learning Progress', icon: BarChart3 },
    ],
  },
  {
    label: 'Learn & Explore',
    items: [
      { id: 'learn', label: 'Learn Programming', icon: BookOpen },
      { id: 'examples', label: 'Code Examples', icon: FileCode2 },
      { id: 'workspace', label: 'Code Workspace', icon: Terminal },
      { id: 'explain', label: 'Line-by-Line', icon: ListChecks },
      { id: 'visualizer', label: 'Visual Execution', icon: Play },
    ],
  },
  {
    label: 'Practice & Help',
    items: [
      { id: 'practice', label: 'Practice Center', icon: Code2 },
      { id: 'quizzes', label: 'Quiz Challenges', icon: HelpCircle },
      { id: 'assistant', label: 'AI Assistant', icon: MessageSquareText },
    ],
  },
  {
    label: 'Personal Library',
    items: [
      { id: 'notes', label: 'My Notes', icon: NotebookPen },
      { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
      { id: 'revision', label: 'Revision Center', icon: RotateCcw },
      { id: 'achievements', label: 'Achievements', icon: Award },
      { id: 'profile', label: 'Student Profile', icon: User },
    ],
  },
];

export const PAGE_META: Record<PageId, { section: string; title: string }> = {
  dashboard: { section: 'Overview', title: 'Dashboard' },
  learn: { section: 'Learn & Explore', title: 'Learn Programming' },
  examples: { section: 'Learn & Explore', title: 'Code Examples' },
  workspace: { section: 'Learn & Explore', title: 'Code Workspace' },
  explain: { section: 'Learn & Explore', title: 'Line-by-Line Explanation' },
  visualizer: { section: 'Learn & Explore', title: 'Visual Code Execution' },
  practice: { section: 'Practice & Help', title: 'Practice Center' },
  quizzes: { section: 'Practice & Help', title: 'Quiz Challenges' },
  assistant: { section: 'Practice & Help', title: 'AI Assistant' },
  notes: { section: 'Personal Library', title: 'My Notes' },
  bookmarks: { section: 'Personal Library', title: 'Bookmarks' },
  revision: { section: 'Personal Library', title: 'Revision Center' },
  progress: { section: 'Overview', title: 'Learning Progress' },
  achievements: { section: 'Personal Library', title: 'Achievements' },
  profile: { section: 'Personal Library', title: 'Student Profile' },
};

interface LayoutProps {
  currentPage: PageId;
  breadcrumbExtra?: string;
  onNavigate: (page: PageId, context?: { lessonId?: string; exampleId?: string }) => void;
  profile: StudentProfile;
  darkMode: boolean;
  onToggleDark: () => void;
  onSignOut?: () => void;
  bookmarksCount: number;
  notesCount: number;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  currentPage,
  breadcrumbExtra,
  onNavigate,
  profile,
  darkMode,
  onToggleDark,
  onSignOut,
  bookmarksCount,
  notesCount,
  children,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const items = [
      ...LESSONS.map((l) => ({
        id: l.id,
        title: l.title,
        meta: `Lesson · ${l.language} · ${l.difficulty}`,
        action: () => onNavigate('learn', { lessonId: l.id }),
      })),
      ...CODE_EXAMPLES.map((e) => ({
        id: e.id,
        title: e.title,
        meta: `Example · ${e.language} · ${e.category}`,
        action: () => onNavigate('explain', { exampleId: e.id }),
      })),
      ...PRACTICE_CHALLENGES.map((c) => ({
        id: c.id,
        title: c.title,
        meta: `Practice · ${c.language} · ${c.difficulty}`,
        action: () => onNavigate('practice'),
      })),
    ];
    if (!q) return items.slice(0, 7);
    return items.filter(
      (i) => i.title.toLowerCase().includes(q) || i.meta.toLowerCase().includes(q)
    );
  }, [searchQuery, onNavigate]);

  const meta = PAGE_META[currentPage];
  const initials = (profile.name || 'S')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-slate-200/70 px-4 dark:border-slate-800/80">
        <button
          type="button"
          onClick={() => {
            onNavigate('dashboard');
            setDrawerOpen(false);
          }}
          className="group flex items-center gap-2.5 text-left whitespace-nowrap shrink-0"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 text-white shadow-md shadow-blue-600/25 transition-transform duration-200 group-hover:scale-105">
            <Code2 className="h-4 w-4" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            CodeExplain
          </span>
        </button>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close navigation menu"
          className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="thin-scroll flex-1 overflow-y-auto px-3 py-4" aria-label="Main Navigation">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="mb-5 last:mb-0">
            <p className="mb-1.5 px-2.5 text-xs font-medium text-slate-400 dark:text-slate-500">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = currentPage === item.id;
                const count =
                  item.id === 'bookmarks'
                    ? bookmarksCount
                    : item.id === 'notes'
                    ? notesCount
                    : null;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate(item.id);
                        setDrawerOpen(false);
                      }}
                      aria-current={active ? 'page' : undefined}
                      className={`group relative flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-all duration-200 whitespace-nowrap ${
                        active
                          ? 'bg-gradient-to-r from-blue-600/12 via-indigo-500/10 to-transparent font-semibold text-blue-700 shadow-xs ring-1 ring-blue-500/20 dark:from-blue-500/20 dark:via-indigo-500/10 dark:text-blue-200 dark:ring-blue-400/25'
                          : 'font-medium text-slate-600 hover:bg-slate-900/[0.04] hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <Icon
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            active
                              ? 'text-blue-600 dark:text-blue-300'
                              : 'group-hover:scale-110'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {count !== null && (
                        <span className="ml-2 text-xs text-slate-400 tabular-nums dark:text-slate-500">
                          {count}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="space-y-1 border-t border-slate-200/70 p-3 dark:border-slate-800/80">
        <button
          type="button"
          onClick={() => {
            onNavigate('profile');
            setDrawerOpen(false);
          }}
          className="group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-all duration-200 hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.05]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-900 to-slate-700 text-xs font-semibold text-white shadow-sm transition-transform duration-200 group-hover:scale-105 dark:from-blue-600 dark:to-indigo-600">
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
              {profile.name || 'Student'}
            </p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              {profile.languages.slice(0, 2).join(' · ') || 'Python'}
            </p>
          </div>
        </button>

        {onSignOut && (
          <button
            type="button"
            onClick={() => {
              onSignOut();
              setDrawerOpen(false);
            }}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-900/[0.04] hover:text-red-600 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-red-400"
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" />
            <span>Sign out</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-slate-100">
      <AmbientBackground />
      <CursorGlow />

      {/* Desktop frosted sidebar */}
      <aside className="glass-surface fixed inset-y-0 left-0 z-30 hidden w-[258px] border-y-0 border-l-0 lg:block">
        {renderSidebarContent()}
      </aside>

      {/* Mobile slide-over drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs transition-opacity"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="glass-surface fixed inset-y-0 left-0 z-50 w-[272px] shadow-2xl animate-toast-in">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main content shell */}
      <div className="relative z-10 flex min-h-screen flex-col lg:pl-[258px]">
        {/* Frosted sticky top header */}
        <header className="glass-surface sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-x-0 border-t-0 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-xl p-2 text-slate-600 transition-colors hover:bg-slate-900/5 lg:hidden dark:text-slate-300 dark:hover:bg-white/10"
            >
              <Menu className="h-5 w-5" />
            </button>

            <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
              <span className="hidden text-slate-400 sm:inline whitespace-nowrap">{meta.section}</span>
              <span className="hidden text-slate-300 sm:inline dark:text-slate-600">/</span>
              <span className="truncate font-semibold text-slate-900 dark:text-slate-100">
                {meta.title}
              </span>
              {breadcrumbExtra && (
                <>
                  <span className="hidden text-slate-300 md:inline dark:text-slate-600">/</span>
                  <span className="hidden max-w-[200px] truncate text-slate-500 md:inline dark:text-slate-400">
                    {breadcrumbExtra}
                  </span>
                </>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/70 px-3.5 py-2 text-sm text-slate-500 shadow-xs transition-all hover:border-blue-300 hover:bg-white hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-400 dark:hover:border-blue-500/40 dark:hover:bg-slate-800 dark:hover:text-slate-100 whitespace-nowrap"
              aria-label="Search lessons and examples"
            >
              <Search className="h-4 w-4" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={onToggleDark}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="rounded-xl border border-slate-200/80 bg-white/70 p-2 text-slate-600 shadow-xs transition-all hover:border-blue-300 hover:bg-white hover:text-blue-600 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:text-sky-300"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <MagneticButton
              type="button"
              onClick={() => onNavigate('workspace')}
              className="btn-premium hidden rounded-xl px-4 py-2 text-sm font-medium sm:inline-flex whitespace-nowrap shrink-0"
            >
              Open Workspace
            </MagneticButton>
          </div>
        </header>

        <main
          key={`${currentPage}-${breadcrumbExtra || ''}`}
          className="animate-page-enter mx-auto w-full max-w-[1320px] flex-1 px-4 py-7 sm:px-6 lg:px-8 lg:py-9"
        >
          {children}
        </main>
      </div>

      {/* Quick Search Command Palette */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 px-4 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Search CodeExplain"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="animate-modal-in glass-card w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-200/70 px-4 py-3.5 dark:border-slate-800/80">
              <Search className="h-4 w-4 text-blue-500" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search lessons, code examples, or challenges..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {searchResults.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-slate-500">
                  No matches found for &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                searchResults.map((res) => (
                  <button
                    key={`${res.meta}-${res.id}`}
                    type="button"
                    onClick={() => {
                      res.action();
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="flex w-full flex-col rounded-xl px-3.5 py-2.5 text-left transition-all hover:bg-blue-600/8 dark:hover:bg-white/5"
                  >
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {res.title}
                    </span>
                    <span className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {res.meta}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
