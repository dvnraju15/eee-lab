export type AcademicYear = 'First Year' | 'Second Year' | 'Third Year' | 'Fourth Year';
export type StudentYearTrack = '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | 'Diploma' | 'Enthusiast';
export type LabModule = 'Basic Electrical' | 'Electronics' | 'Electrical Machines' | 'Power Electronics';
export type ProjectDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type AppRoute =
  | 'home'
  | 'curriculum'
  | 'virtual-lab'
  | 'simulator'
  | 'components'
  | 'projects'
  | 'applications'
  | 'quizzes'
  | 'dashboard'
  | 'admin'
  | 'search';

export interface PracticalLesson {
  title: string;
  keyTakeaway: string;
  practicalDemo: string;
  formula?: string;
}

export interface SubjectItem {
  id: string;
  title: string;
  year: AcademicYear;
  summary: string;
  practicalFocus: string;
  lessons: PracticalLesson[];
  linkedExperimentIds: string[];
  applications: string[];
  diagramType: 'circuit' | 'machine' | 'power' | 'digital' | 'control' | 'ev';
  isCustom?: boolean;
}

export interface QuizQuestion {
  id: string;
  subject: string;
  experimentId?: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  isCustom?: boolean;
}

export interface ExperimentItem {
  id: string;
  title: string;
  module: LabModule;
  objective: string;
  components: string[];
  diagramKey: string;
  diagramUrl?: string;
  workingPrinciple: string;
  steps: string[];
  expectedObservations: string;
  resultsAndApplications: string[];
  interactivePreset?:
    | 'ohms-law'
    | 'kirchhoff'
    | 'series-parallel'
    | 'measurement'
    | 'diode'
    | 'zener'
    | 'rectifier'
    | 'transistor'
    | 'led'
    | 'logic-gates'
    | 'transformer'
    | 'dc-motor'
    | 'dc-generator'
    | 'induction-motor'
    | 'synchronous'
    | 'controlled-rectifier'
    | 'dc-dc-converter'
    | 'inverter'
    | 'switching';
  knowledgeCheck: QuizQuestion[];
  isCustom?: boolean;
}

export interface ComponentSpec {
  id: string;
  name: string;
  category: 'Passive' | 'Semiconductor' | 'Machines & Power' | 'Control & Protection' | 'Sources & Sensors';
  symbolKey: string;
  definition: string;
  workingPrinciple: string;
  types: string[];
  applications: string[];
  characteristics: { label: string; value: string }[];
  practicalExample: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  difficulty: ProjectDifficulty;
  overview: string;
  problemStatement: string;
  components: string[];
  blockStages: string[];
  circuitNotes: string;
  workingExplanation: string;
  applications: string[];
  expectedOutcome: string;
  safetyNote: string;
  imageUrl?: string;
  isCustom?: boolean;
}

export interface RealWorldApplication {
  id: string;
  title: string;
  summary: string;
  coreConcepts: string[];
  systemFlow: string[];
  practicalExample: string;
  imageUrl?: string;
}

export interface LearningResource {
  id: string;
  title: string;
  category: string;
  summary: string;
  targetRoute?: AppRoute;
  url?: string;
  imageUrl?: string;
  isCustom?: boolean;
}

export interface StudentProfile {
  uid: string;
  displayName: string;
  academicYear: StudentYearTrack;
  completedExperiments: string[];
  savedLessons: string[];
  bookmarkedProjects: string[];
  recentlyViewed: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface QuizAttemptRecord {
  id: string;
  uid: string;
  quizId: string;
  quizTitle: string;
  subject: string;
  score: number;
  totalQuestions: number;
  createdAt?: { seconds: number; nanoseconds: number } | Date;
}

export interface AdminUserSummary {
  uid: string;
  displayName: string;
  academicYear: string;
  completedCount: number;
  savedCount: number;
  email?: string;
}
