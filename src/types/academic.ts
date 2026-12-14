export type AcademicSubject =
  | 'All Disciplines'
  | 'Pure & Applied Mathematics'
  | 'AI & Computer Science'
  | 'Quantum & Physics'
  | 'Biomedical & Genetics'
  | 'Economics & Game Theory'
  | 'Philosophy & Logic'
  | 'Technical English & Languages';

export type AcademicDifficulty =
  | 'Introductory'
  | 'Undergraduate'
  | 'Graduate'
  | 'Advanced Research';

export type ThemeId = 'parchment' | 'dark' | 'oxford' | 'forest' | 'sepia';
export type SubscriptionTier = 'free' | 'pro' | 'fellow';

export interface TableOfContentItem {
  id: string;
  title: string;
  level?: number;
}

export interface ConceptualPillar {
  title: string;
  explanation: string;
  significance: string;
}

export interface Misconception {
  misconception: string;
  correction: string;
}

export interface DefinitionOrFormula {
  term: string;
  definition: string;
}

export interface AcademicSummary {
  executiveSummary: string;
  corePillars: ConceptualPillar[];
  intuitiveAnalogy: string;
  studentMisconceptions: Misconception[];
  keyDefinitionsOrFormulas: DefinitionOrFormula[];
  highYieldTakeaways: string[];
}

export type QuestionCategoryType =
  | 'all'
  | 'conceptual'
  | 'true_false'
  | 'spot_mistake'
  | 'calculation';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  conceptualHint: string;
  // Pedagogical Question Type (defaults to conceptual)
  questionType?: 'conceptual' | 'true_false' | 'spot_mistake' | 'calculation';
  // Specific mistake diagnosis explaining why incorrect options were tempting or flawed
  mistakeExplanations?: Record<number, string>;
  // For spot_mistake questions: highlighted premise or derivation steps
  codeOrDerivationSteps?: string[];
  // For true_false questions: scientific counter-example or proof justification
  scientificJustification?: string;
}

export type FlashcardType = 'standard' | 'cloze' | 'reverse' | 'formula';

export interface Flashcard {
  id: string;
  category: string;
  front: string;
  back: string;
  hint: string;
  // Optimized Active Recall parameters
  cardType?: FlashcardType;
  clozeTarget?: string; // Missing key phrase for cloze testing
  leitnerBox?: number;  // 1 to 3 Leitner box stage
}

export interface AcademicDocument {
  id: string;
  title: string;
  subtitle: string;
  subject: AcademicSubject;
  difficulty: AcademicDifficulty;
  readingTime: number; // minutes
  author: string;
  institutionOrSource: string;
  year?: string;
  accentColor: string;
  iconName: string;
  abstract: string;
  fullText: string;
  // University Course metadata
  courseName?: string; // e.g. "Ali Riyaziyyat I", "Proqramlaşdırmanın Əsasları"
  courseYear?: '1-ci Kurs' | '2-ci Kurs' | '3-cü Kurs' | '4-cü Kurs';
  semester?: 'I Semestr' | 'II Semestr';
  targetMajors?: string[]; // e.g. ["Kompüter Mühəndisliyi", "İnformasiya Texnologiyaları"]
  lessonNumber?: number;
  tableOfContents?: TableOfContentItem[];
  preloadedSummary?: AcademicSummary;
  preloadedQuiz?: QuizQuestion[];
  preloadedFlashcards?: Flashcard[];
  // Multilingual preloaded quizzes and flashcards
  localizedQuizzes?: Partial<Record<'az' | 'en' | 'tr' | 'ru', QuizQuestion[]>>;
  localizedFlashcards?: Partial<Record<'az' | 'en' | 'tr' | 'ru', Flashcard[]>>;
  localizedSummaries?: Partial<Record<'az' | 'en' | 'tr' | 'ru', AcademicSummary>>;
  isCustom?: boolean;
  richHtml?: string;
  // Multilingual synchronized content
  localizedContent?: Partial<
    Record<
      'az' | 'en' | 'tr' | 'ru',
      {
        title: string;
        subtitle: string;
        abstract: string;
        fullText: string;
        richHtml?: string;
        tableOfContents?: TableOfContentItem[];
      }
    >
  >;
}

export type TeacherPersonaId = 'socratic' | 'intuitive' | 'rigorous' | 'exam-prep';

export interface TeacherPersona {
  id: TeacherPersonaId;
  name: string;
  title: string;
  specialty: string;
  pedagogy: string;
  avatarBg: string;
  greeting: string;
  suggestedPrompts: string[];
  localizedGreetings?: Partial<Record<'az' | 'en' | 'tr' | 'ru', string>>;
  localizedPrompts?: Partial<Record<'az' | 'en' | 'tr' | 'ru', string[]>>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  personaId?: TeacherPersonaId;
  snippetContext?: string;
}

export interface SeminarSession {
  id: string;
  title: string;
  docId: string;
  docTitle: string;
  personaId: TeacherPersonaId;
  language: 'az' | 'en' | 'tr' | 'ru';
  pinned?: boolean;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export type QuizDifficulty = 'easy' | 'medium' | 'hard';

export interface QuizConfig {
  count: number;
  difficulty: QuizDifficulty;
  questionCategory?: QuestionCategoryType;
  autoStart?: boolean;
  timestamp?: number;
}

export interface SynthesisCard {
  id: string;
  sourceDocId: string;
  sourceDocTitle: string;
  sourceDocAuthor?: string;
  sourceDocSubject?: string;
  snippet: string;
  commentary?: string;
  createdAt: number;
  tags?: string[];
}

