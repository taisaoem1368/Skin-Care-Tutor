export type AppMode = "home" | "study" | "study-result" | "exam" | "exam-result";

export interface StudyState {
  currentIndex: number;
  answers: (number | null)[];
  showResult: boolean;
  completed: boolean;
}

export interface ExamState {
  questionOrder: number[];
  currentIndex: number;
  answers: (number | null)[];
  submitted: boolean;
  startedAt: number;
}

export interface AppState {
  mode: AppMode;
  study: StudyState;
  exam: ExamState;
}
