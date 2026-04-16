import { useLocalStorage } from "./hooks/useStorage";
import { AppMode, StudyState, ExamState } from "./types";
import { questions } from "./data/questions";
import HomeScreen from "./pages/HomeScreen";
import StudyScreen from "./pages/StudyScreen";
import StudyResultScreen from "./pages/StudyResultScreen";
import ExamScreen from "./pages/ExamScreen";
import ExamResultScreen from "./pages/ExamResultScreen";

const defaultStudyState: StudyState = {
  currentIndex: 0,
  answers: new Array(questions.length).fill(null),
  showResult: false,
  completed: false,
};

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function createExamState(): ExamState {
  return {
    questionOrder: shuffleArray(questions.map((_, i) => i)),
    currentIndex: 0,
    answers: new Array(questions.length).fill(null),
    submitted: false,
    startedAt: Date.now(),
  };
}

export default function App() {
  const [mode, setMode] = useLocalStorage<AppMode>("scq_mode", "home");
  const [studyState, setStudyState] = useLocalStorage<StudyState>("scq_study", defaultStudyState);
  const [examState, setExamState] = useLocalStorage<ExamState>("scq_exam", createExamState());

  function handleStudy() {
    setMode("study");
  }

  function handleExam() {
    if (examState.submitted) {
      setMode("exam-result");
    } else {
      setMode("exam");
    }
  }

  function handleStudyReset() {
    setStudyState({
      ...defaultStudyState,
      answers: new Array(questions.length).fill(null),
    });
    setMode("study");
  }

  function handleExamReset() {
    const newExam = createExamState();
    setExamState(newExam);
    setMode("exam");
  }

  function handleStudyShowResults() {
    setMode("study-result");
  }

  function handleExamSubmit() {
    setExamState({ ...examState, submitted: true });
    setMode("exam-result");
  }

  return (
    <div className="app-wrapper">
      <div className="phone-frame">
        {mode === "home" && (
          <HomeScreen onStudy={handleStudy} onExam={handleExam} />
        )}
        {mode === "study" && (
          <StudyScreen
            state={studyState}
            onUpdateState={setStudyState}
            onBack={() => setMode("home")}
            onReset={handleStudyReset}
            onShowResults={handleStudyShowResults}
          />
        )}
        {mode === "study-result" && (
          <StudyResultScreen
            state={studyState}
            onBack={() => setMode("study")}
            onReset={handleStudyReset}
            onGoHome={() => setMode("home")}
          />
        )}
        {mode === "exam" && (
          <ExamScreen
            state={examState}
            onUpdateState={setExamState}
            onBack={() => setMode("home")}
            onReset={handleExamReset}
            onSubmit={handleExamSubmit}
          />
        )}
        {mode === "exam-result" && (
          <ExamResultScreen
            state={examState}
            onReset={handleExamReset}
            onGoHome={() => setMode("home")}
          />
        )}
      </div>
    </div>
  );
}
