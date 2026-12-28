export type AppView = 'cover' | 'workspace' | 'results';

export type ExamMode = 'latihan' | 'tryout';

export type QuestionType = 'mcq' | 'short_numeric';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type SpeechLang = 'id-ID' | 'en-US';

export interface RichRun {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  sup?: boolean;
  lang?: SpeechLang;
}

export interface StimulusParagraph {
  id: string;
  runs: RichRun[];
}

export interface AccentTheme {
  id: string;
  name: string;
  beamA: string;
  beamB: string;
  glowA: string;
  glowB: string;
  textClass: string;
  softBgClass: string;
  borderClass: string;
  activeOptionClass: string;
  chipActiveClass: string;
}

export interface StimulusGroup {
  id: string;
  label: string;
  title: string;
  questionRangeLabel: string;
  instruction?: string;
  paragraphs: StimulusParagraph[];
  source?: string;
  theme: AccentTheme;
  questionIds: number[];
}

export interface QuestionOption {
  key: OptionKey;
  runs: RichRun[];
  plainText: string;
}

export interface QuestionExplanation {
  formalIntro: string;
  formalPoints: string[];
  optionAnalysis?: Partial<Record<OptionKey, string>>;
  fastStrategyTitle: string;
  fastSteps: string[];
  keywords: string[];
  trapWarning: string;
}

export interface Question {
  id: number;
  groupId: string;
  type: QuestionType;
  promptRuns: RichRun[];
  highlightRuns?: RichRun[];
  afterHighlightRuns?: RichRun[];
  suffixInstruction?: string;
  options?: QuestionOption[];
  correctAnswer: string;
  /** Simulated IRT 2PL difficulty parameter (b), typically -2.0 to +2.0 */
  irtDifficulty: number;
  /** Simulated IRT 2PL discrimination parameter (a), typically 0.7 to 1.6 */
  irtDiscrimination: number;
  topic: string;
  explanation: QuestionExplanation;
  /** Original PDF page reference for traceability */
  pdfPage: number;
}

export interface UserSessionData {
  mode: ExamMode;
  answers: Record<number, string>;
  flaggedIds: number[];
  checkedIds: number[];
  revealedExplanations: number[];
  currentGroupIndex: number;
  currentQuestionId: number;
  tryoutRemainingSeconds: number;
  tryoutStartedAt: number | null;
  tryoutSubmitted: boolean;
  lastSubmittedAt: number | null;
}

export interface QuestionEvaluation {
  questionId: number;
  userAnswer: string;
  correctAnswer: string;
  status: 'correct' | 'incorrect' | 'unanswered';
  difficulty: number;
  discrimination: number;
  topic: string;
  groupId: string;
}

export interface GroupSummary {
  groupId: string;
  label: string;
  title: string;
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  accuracyPct: number;
}

export interface IRTResult {
  score: number;
  theta: number;
  standardError: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  rawPercent: number;
  tierLabel: string;
  tierDescription: string;
  evaluations: QuestionEvaluation[];
  groupSummaries: GroupSummary[];
  recommendations: string[];
}
