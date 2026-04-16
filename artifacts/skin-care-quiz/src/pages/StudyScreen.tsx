import { useState } from "react";
import { ChevronLeft, RotateCcw, CheckCircle2 } from "lucide-react";
import { questions } from "../data/questions";
import { StudyState } from "../types";

interface StudyScreenProps {
  state: StudyState;
  onUpdateState: (state: StudyState) => void;
  onBack: () => void;
  onReset: () => void;
  onShowResults: () => void;
}

export default function StudyScreen({
  state,
  onUpdateState,
  onBack,
  onReset,
  onShowResults,
}: StudyScreenProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const currentQ = questions[state.currentIndex];
  const totalQ = questions.length;
  const answered = state.answers.filter((a) => a !== null).length;
  const progress = ((state.currentIndex + 1) / totalQ) * 100;

  const selectedAnswer = state.answers[state.currentIndex];

  function handleSelect(index: number) {
    if (state.showResult) return;
    const newAnswers = [...state.answers];
    newAnswers[state.currentIndex] = index;
    onUpdateState({ ...state, answers: newAnswers, showResult: true });
  }

  function handleNext() {
    if (!state.showResult) return;
    if (state.currentIndex >= totalQ - 1) {
      onUpdateState({ ...state, completed: true, showResult: false });
      onShowResults();
      return;
    }
    onUpdateState({
      ...state,
      currentIndex: state.currentIndex + 1,
      showResult: false,
    });
  }

  function getOptionClass(index: number): string {
    if (!state.showResult) {
      return selectedAnswer === index ? "option-selected" : "option-default";
    }
    if (index === currentQ.correctIndex) return "option-correct";
    if (index === selectedAnswer && selectedAnswer !== currentQ.correctIndex) return "option-wrong";
    return "option-default";
  }

  if (confirmReset) {
    return (
      <div className="confirm-dialog-overlay">
        <div className="confirm-dialog">
          <h3>Làm lại từ đầu?</h3>
          <p>Toàn bộ tiến trình ôn tập sẽ bị xóa. Bạn có chắc không?</p>
          <div className="confirm-buttons">
            <button className="btn-cancel" onClick={() => setConfirmReset(false)}>
              Hủy
            </button>
            <button
              className="btn-confirm-reset"
              onClick={() => {
                setConfirmReset(false);
                onReset();
              }}
            >
              Làm lại
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isLast = state.currentIndex >= totalQ - 1;

  return (
    <div className="screen">
      <div className="top-bar">
        <button className="top-btn" onClick={onBack}>
          <ChevronLeft size={20} />
          <span>Trang chủ</span>
        </button>
        <div className="top-center">
          <span className="top-label">Ôn Tập</span>
        </div>
        <button className="top-btn top-btn-right" onClick={() => setConfirmReset(true)}>
          <RotateCcw size={16} />
          <span>Làm lại</span>
        </button>
      </div>

      <div className="progress-bar-wrap">
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="progress-text">
          <span>Câu {state.currentIndex + 1}/{totalQ}</span>
          <span>Đã trả lời: {answered}/{totalQ}</span>
        </div>
      </div>

      <div className="question-card">
        <div className="question-number">Câu {state.currentIndex + 1}</div>
        <div className="question-text">{currentQ.question}</div>
      </div>

      <div className="options-list options-stretch">
        {currentQ.options.map((opt, i) => (
          <button
            key={i}
            className={`option-btn ${getOptionClass(i)}`}
            onClick={() => handleSelect(i)}
            disabled={state.showResult}
          >
            <span className="option-letter">{String.fromCharCode(65 + i)}</span>
            <span className="option-text">{opt}</span>
            {state.showResult && i === currentQ.correctIndex && (
              <CheckCircle2 size={18} className="option-check" />
            )}
          </button>
        ))}
      </div>

      <div className="bottom-action">
        <button
          className={`btn-next ${!state.showResult ? "btn-next-disabled" : ""}`}
          onClick={handleNext}
          disabled={!state.showResult}
        >
          {!state.showResult
            ? "Chọn một đáp án"
            : isLast
            ? "Xem kết quả"
            : "Tiếp tục"}
        </button>
      </div>
    </div>
  );
}
