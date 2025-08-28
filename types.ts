
export interface Prophet {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: (props: { className?: string }) => JSX.Element;
}

export interface StoryPage {
  page_no: number;
  text: string;
  image_prompt: string;
}

export type StoryContent = StoryPage[];

export interface QuizQuestion {
  question: string;
  options: string[];
  correct_answer: string;
}

export type QuizContent = QuizQuestion[];

export interface GeneratedContent {
  story: StoryContent;
  quiz: QuizContent;
}

export interface QuizResult {
  score: number;
  total: number;
}

export enum ViewState {
  PROPHET_SELECTION = 'PROPHET_SELECTION',
  STORY = 'STORY',
  QUIZ = 'QUIZ',
  RESULT = 'RESULT',
}

export interface AppState {
  view: ViewState;
  selectedProphet: Prophet | null;
  story: StoryContent | null;
  quiz: QuizContent | null;
  result: QuizResult | null;
  isLoading: boolean;
  error: string | null;
}
