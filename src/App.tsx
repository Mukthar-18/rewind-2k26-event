import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { ToastContainer } from './components/ui/Primitives';
import {
  DEFAULT_PROFILE,
  INITIAL_ACHIEVEMENTS,
  INITIAL_BOOKMARKS,
  INITIAL_DAILY_GOALS,
  INITIAL_NOTES,
  INITIAL_REVISION_CARDS,
  LESSONS,
} from './data/curriculum';
import { Achievements } from './pages/Achievements';
import { AssistantInterface } from './pages/AssistantInterface';
import { Bookmarks } from './pages/Bookmarks';
import { CodeExamples } from './pages/CodeExamples';
import { CodeWorkspace } from './pages/CodeWorkspace';
import { Dashboard } from './pages/Dashboard';
import { LearningProgress } from './pages/LearningProgress';
import { LearnProgramming } from './pages/LearnProgramming';
import { LineByLine } from './pages/LineByLine';
import { LoginPage } from './pages/LoginPage';
import { Notes } from './pages/Notes';
import { Onboarding } from './pages/Onboarding';
import { PracticeCenter } from './pages/PracticeCenter';
import { QuizChallenges } from './pages/QuizChallenges';
import { RevisionCenter } from './pages/RevisionCenter';
import { StudentProfilePage } from './pages/StudentProfile';
import { VisualExecution } from './pages/VisualExecution';
import {
  BookmarkItem,
  CodeExample,
  DailyGoal,
  Lesson,
  NoteItem,
  PageId,
  RevisionCard,
  StudentProfile,
  ToastMessage,
} from './types';

const STORAGE_KEY = 'codeexplain_state_v1';

interface PersistedState {
  profile: StudentProfile;
  goals: DailyGoal[];
  completedLessons: string[];
  solvedChallenges: string[];
  quizScores: Record<string, number>;
  notes: NoteItem[];
  bookmarks: BookmarkItem[];
  revisionCards: RevisionCard[];
  darkMode: boolean;
  isLoggedIn?: boolean;
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { isLoggedIn: false, ...(JSON.parse(raw) as PersistedState) };
    }
  } catch {
    // Fallback to initial seeded UI state
  }
  return {
    profile: DEFAULT_PROFILE,
    goals: INITIAL_DAILY_GOALS,
    completedLessons: ['py-variables-types'],
    solvedChallenges: ['ch-sum-even'],
    quizScores: { 'quiz-py-basics': 100 },
    notes: INITIAL_NOTES,
    bookmarks: INITIAL_BOOKMARKS,
    revisionCards: INITIAL_REVISION_CARDS,
    darkMode: false,
    isLoggedIn: false,
  };
}

export default function App() {
  const [state, setState] = useState<PersistedState>(loadState);
  const [currentPage, setCurrentPage] = useState<PageId>('dashboard');
  const [selectedLessonId, setSelectedLessonId] = useState<string | undefined>(undefined);
  const [selectedExampleId, setSelectedExampleId] = useState<string | undefined>(undefined);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [state.darkMode]);

  const notify = (
    type: 'success' | 'error' | 'info',
    title: string,
    description?: string
  ) => {
    const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, type, title, description }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const navigate = (
    page: PageId,
    context?: { lessonId?: string; exampleId?: string }
  ) => {
    setCurrentPage(page);
    if (page === 'learn') {
      setSelectedLessonId(context?.lessonId);
    }
    if (context?.exampleId) {
      setSelectedExampleId(context.exampleId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleGoal = (id: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g)),
    }));
  };

  const toggleLessonComplete = (lesson: Lesson) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lesson.id);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lesson.id)
        : [...prev.completedLessons, lesson.id];
      notify(
        'success',
        exists ? 'Marked lesson incomplete' : 'Lesson completed',
        lesson.title
      );
      return { ...prev, completedLessons };
    });
  };

  const isBookmarked = (itemId: string) =>
    state.bookmarks.some((b) => b.itemId === itemId);

  const toggleBookmarkLesson = (lesson: Lesson) => {
    setState((prev) => {
      const existing = prev.bookmarks.find((b) => b.itemId === lesson.id);
      if (existing) {
        notify('info', 'Removed bookmark', lesson.title);
        return {
          ...prev,
          bookmarks: prev.bookmarks.filter((b) => b.itemId !== lesson.id),
        };
      }
      notify('success', 'Lesson bookmarked', lesson.title);
      return {
        ...prev,
        bookmarks: [
          {
            id: `bm-${Date.now()}`,
            itemId: lesson.id,
            type: 'lesson',
            title: lesson.title,
            language: lesson.language,
            subtitle: `${lesson.category} · ${lesson.durationMin} min lesson`,
            savedAt: 'Just now',
          },
          ...prev.bookmarks,
        ],
      };
    });
  };

  const toggleBookmarkExample = (example: CodeExample) => {
    setState((prev) => {
      const existing = prev.bookmarks.find((b) => b.itemId === example.id);
      if (existing) {
        notify('info', 'Removed bookmark', example.title);
        return {
          ...prev,
          bookmarks: prev.bookmarks.filter((b) => b.itemId !== example.id),
        };
      }
      notify('success', 'Example bookmarked', example.title);
      return {
        ...prev,
        bookmarks: [
          {
            id: `bm-${Date.now()}`,
            itemId: example.id,
            type: 'example',
            title: example.title,
            language: example.language,
            subtitle: `${example.lines.length} lines · ${example.category}`,
            savedAt: 'Just now',
          },
          ...prev.bookmarks,
        ],
      };
    });
  };

  const createNote = (note: Omit<NoteItem, 'id' | 'updatedAt'>): NoteItem => {
    const created: NoteItem = {
      ...note,
      id: `note-${Date.now()}`,
      updatedAt: 'Just now',
    };
    setState((prev) => ({ ...prev, notes: [created, ...prev.notes] }));
    notify('success', 'Note created');
    return created;
  };

  const updateNote = (id: string, patch: Partial<NoteItem>) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.map((n) =>
        n.id === id ? { ...n, ...patch, updatedAt: 'Just now' } : n
      ),
    }));
  };

  const deleteNote = (id: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
    notify('info', 'Note deleted');
  };

  const saveNoteFromLesson = (lesson: Lesson) => {
    createNote({
      title: `Notes: ${lesson.title}`,
      topic: lesson.category,
      language: lesson.language,
      content: `${lesson.summary}\n\nKey objectives:\n${lesson.objectives
        .map((o) => `- ${o}`)
        .join('\n')}`,
    });
  };

  const saveSnapshotNote = (example: CodeExample, code: string) => {
    createNote({
      title: `Workspace snapshot: ${example.title}`,
      topic: example.category,
      language: example.language,
      content: `${example.explanationSummary}\n\n${code}`,
    });
  };

  const markChallengeSolved = (id: string, title: string) => {
    setState((prev) => {
      if (prev.solvedChallenges.includes(id)) {
        notify('success', 'Sample checks passed', title);
        return prev;
      }
      notify('success', 'Challenge solved', title);
      return { ...prev, solvedChallenges: [...prev.solvedChallenges, id] };
    });
  };

  const finishQuiz = (deckId: string, scorePct: number, title: string) => {
    setState((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [deckId]: Math.max(prev.quizScores[deckId] ?? 0, scorePct),
      },
    }));
    notify('success', `Quiz completed: ${scorePct}%`, title);
  };

  const rateRevisionCard = (id: string, rating: 'again' | 'hard' | 'good' | 'easy') => {
    setState((prev) => ({
      ...prev,
      revisionCards: prev.revisionCards.map((c) =>
        c.id === id ? { ...c, lastRating: rating } : c
      ),
    }));
  };

  const resetRevisionSession = () => {
    setState((prev) => ({
      ...prev,
      revisionCards: prev.revisionCards.map((c) => ({ ...c, lastRating: undefined })),
    }));
  };

  const resetAllData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      profile: DEFAULT_PROFILE,
      goals: INITIAL_DAILY_GOALS,
      completedLessons: ['py-variables-types'],
      solvedChallenges: ['ch-sum-even'],
      quizScores: { 'quiz-py-basics': 100 },
      notes: INITIAL_NOTES,
      bookmarks: INITIAL_BOOKMARKS,
      revisionCards: INITIAL_REVISION_CARDS,
      darkMode: false,
      isLoggedIn: false,
    });
    setCurrentPage('dashboard');
    notify('info', 'Local data reset', 'Returning to sign in.');
  };

  if (!state.isLoggedIn) {
    return (
      <>
        <LoginPage
          darkMode={state.darkMode}
          onToggleDark={() => setState((prev) => ({ ...prev, darkMode: !prev.darkMode }))}
          defaultEmail={state.profile.email}
          onAuthenticated={({ name, email, isNewUser }) => {
            setState((prev) => ({
              ...prev,
              isLoggedIn: true,
              profile: {
                ...prev.profile,
                email,
                name: name || prev.profile.name || 'Maya Chen',
                onboardingCompleted: isNewUser ? false : prev.profile.onboardingCompleted,
              },
            }));
            notify('success', 'Signed in', `Welcome to CodeExplain, ${name || state.profile.name || 'Maya'}.`);
          }}
        />
        <ToastContainer
          toasts={toasts}
          onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
        />
      </>
    );
  }

  if (!state.profile.onboardingCompleted) {
    return (
      <>
        <Onboarding
          initialProfile={state.profile}
          onComplete={(profile) => {
            setState((prev) => ({ ...prev, profile }));
            notify('success', `Welcome, ${profile.name}`, 'Your personalized dashboard is ready.');
          }}
        />
        <ToastContainer
          toasts={toasts}
          onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
        />
      </>
    );
  }

  const dueRevisionCount = state.revisionCards.filter(
    (c) => !c.lastRating || c.lastRating === 'again'
  ).length;

  const activeLessonTitle =
    currentPage === 'learn' && selectedLessonId
      ? LESSONS.find((l) => l.id === selectedLessonId)?.title
      : undefined;

  const computedAchievements = INITIAL_ACHIEVEMENTS.map((ac) => {
    if (ac.id === 'ac-3') {
      const progress = state.notes.length;
      return { ...ac, progress, unlocked: progress >= ac.target };
    }
    if (ac.id === 'ac-4') {
      const progress = state.solvedChallenges.length;
      return { ...ac, progress, unlocked: progress >= ac.target };
    }
    return ac;
  });

  return (
    <>
      <Layout
        currentPage={currentPage}
        breadcrumbExtra={activeLessonTitle}
        onNavigate={navigate}
        profile={state.profile}
        darkMode={state.darkMode}
        onToggleDark={() => setState((prev) => ({ ...prev, darkMode: !prev.darkMode }))}
        onSignOut={() => {
          setState((prev) => ({ ...prev, isLoggedIn: false }));
          notify('info', 'Signed out', 'See you next study session.');
        }}
        bookmarksCount={state.bookmarks.length}
        notesCount={state.notes.length}
      >
        {currentPage === 'dashboard' && (
          <Dashboard
            profile={state.profile}
            goals={state.goals}
            onToggleGoal={toggleGoal}
            completedLessons={state.completedLessons}
            bookmarksCount={state.bookmarks.length}
            notesCount={state.notes.length}
            dueRevisionCount={dueRevisionCount}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'learn' && (
          <LearnProgramming
            selectedLessonId={selectedLessonId}
            onSelectLesson={setSelectedLessonId}
            completedLessons={state.completedLessons}
            onToggleComplete={toggleLessonComplete}
            isBookmarked={isBookmarked}
            onToggleBookmark={toggleBookmarkLesson}
            onSaveNoteFromLesson={saveNoteFromLesson}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'examples' && (
          <CodeExamples
            isBookmarked={isBookmarked}
            onToggleBookmark={toggleBookmarkExample}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'workspace' && (
          <CodeWorkspace
            initialExampleId={selectedExampleId}
            onNotify={notify}
            onSaveSnapshotNote={saveSnapshotNote}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'explain' && (
          <LineByLine
            initialExampleId={selectedExampleId}
            isBookmarked={isBookmarked}
            onToggleBookmark={toggleBookmarkExample}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'visualizer' && <VisualExecution />}

        {currentPage === 'practice' && (
          <PracticeCenter
            solvedChallenges={state.solvedChallenges}
            onMarkSolved={markChallengeSolved}
          />
        )}

        {currentPage === 'quizzes' && (
          <QuizChallenges
            quizScores={state.quizScores}
            onFinishQuiz={finishQuiz}
          />
        )}

        {currentPage === 'assistant' && <AssistantInterface onNotify={notify} />}

        {currentPage === 'notes' && (
          <Notes
            notes={state.notes}
            onCreateNote={createNote}
            onUpdateNote={updateNote}
            onDeleteNote={deleteNote}
          />
        )}

        {currentPage === 'bookmarks' && (
          <Bookmarks
            bookmarks={state.bookmarks}
            onRemove={(id) => {
              setState((prev) => ({
                ...prev,
                bookmarks: prev.bookmarks.filter((b) => b.id !== id),
              }));
              notify('info', 'Bookmark removed');
            }}
            onClearAll={() => {
              setState((prev) => ({ ...prev, bookmarks: [] }));
              notify('info', 'Cleared all bookmarks');
            }}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'revision' && (
          <RevisionCenter
            cards={state.revisionCards}
            onRateCard={rateRevisionCard}
            onResetSession={resetRevisionSession}
          />
        )}

        {currentPage === 'progress' && (
          <LearningProgress
            completedLessons={state.completedLessons}
            solvedChallenges={state.solvedChallenges}
            quizScores={state.quizScores}
            dailyGoalMinutes={state.profile.dailyGoalMinutes}
          />
        )}

        {currentPage === 'achievements' && (
          <Achievements achievements={computedAchievements} />
        )}

        {currentPage === 'profile' && (
          <StudentProfilePage
            profile={state.profile}
            darkMode={state.darkMode}
            onToggleDark={() => setState((prev) => ({ ...prev, darkMode: !prev.darkMode }))}
            onSaveProfile={(profile) => {
              setState((prev) => ({ ...prev, profile }));
              notify('success', 'Profile saved');
            }}
            onReopenOnboarding={() =>
              setState((prev) => ({
                ...prev,
                profile: { ...prev.profile, onboardingCompleted: false },
              }))
            }
            onResetAllData={resetAllData}
          />
        )}
      </Layout>

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </>
  );
}
