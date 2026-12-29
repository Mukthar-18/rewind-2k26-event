export type PageId =
  | 'dashboard'
  | 'learn'
  | 'examples'
  | 'workspace'
  | 'explain'
  | 'visualizer'
  | 'practice'
  | 'quizzes'
  | 'assistant'
  | 'notes'
  | 'bookmarks'
  | 'revision'
  | 'progress'
  | 'achievements'
  | 'profile';

export type Language = 'Python' | 'JavaScript' | 'Java' | 'C++';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface StudentProfile {
  name: string;
  educationLevel: string;
  experience: string;
  languages: Language[];
  dailyGoalMinutes: number;
  onboardingCompleted: boolean;
  joinedDate: string;
  fontSize: 'compact' | 'comfortable' | 'large';
  email: string;
}

export interface DailyGoal {
  id: string;
  label: string;
  target: string;
  completed: boolean;
}

export interface LessonSection {
  heading: string;
  body: string;
  code?: string;
  language?: Language;
  takeaway?: string;
}

export interface Lesson {
  id: string;
  title: string;
  category: string;
  language: Language;
  difficulty: Difficulty;
  durationMin: number;
  summary: string;
  objectives: string[];
  sections: LessonSection[];
  exampleId?: string;
}

export interface CodeExample {
  id: string;
  title: string;
  category: string;
  language: Language;
  difficulty: Difficulty;
  description: string;
  code: string;
  expectedOutput: string;
  simulatedError?: {
    line: number;
    message: string;
    hint: string;
  };
  explanationSummary: string;
  lines: {
    lineNumber: number;
    text: string;
    title: string;
    explanation: string;
    concept: string;
    pitfall?: string;
  }[];
}

export interface ExecutionStep {
  step: number;
  lineNumber: number;
  action: string;
  variables: Record<string, string>;
  callStack: string[];
  arrayState?: {
    label: string;
    values: (string | number)[];
    activeIndices: number[];
    pointerLabels?: Record<number, string>;
  };
  output: string[];
}

export interface VisualTrace {
  id: string;
  title: string;
  language: Language;
  description: string;
  code: string[];
  steps: ExecutionStep[];
}

export interface PracticeChallenge {
  id: string;
  title: string;
  language: Language;
  difficulty: Difficulty;
  category: string;
  timeEstimate: string;
  prompt: string;
  constraints: string[];
  hints: string[];
  starterCode: string;
  solutionPreview: string;
  testCases: {
    id: string;
    input: string;
    expected: string;
    explanation: string;
  }[];
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizDeck {
  id: string;
  title: string;
  topic: string;
  language: Language;
  difficulty: Difficulty;
  durationMin: number;
  questions: QuizQuestion[];
}

export interface NoteItem {
  id: string;
  title: string;
  topic: string;
  language: Language;
  content: string;
  updatedAt: string;
}

export interface BookmarkItem {
  id: string;
  itemId: string;
  type: 'lesson' | 'example' | 'explanation';
  title: string;
  language: Language;
  subtitle: string;
  savedAt: string;
}

export interface RevisionCard {
  id: string;
  topic: string;
  language: Language;
  question: string;
  codeSnippet?: string;
  answer: string;
  lastRating?: 'again' | 'hard' | 'good' | 'easy';
  dueLabel: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: 'Consistency' | 'Mastery' | 'Practice' | 'Organization';
  description: string;
  progress: number;
  target: number;
  unit: string;
  unlocked: boolean;
  unlockedDate?: string;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  codeBlock?: string;
  language?: Language;
  bullets?: string[];
  timestamp: string;
}

export interface AssistantThread {
  id: string;
  title: string;
  topic: string;
  updatedAt: string;
  messages: AssistantMessage[];
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}
