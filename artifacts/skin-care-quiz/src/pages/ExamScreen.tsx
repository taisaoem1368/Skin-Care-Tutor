import { useState } from "react";
import { RotateCcw, ChevronLeft } from "lucide-react";
import { questions } from "../data/questions";
import { ExamState } from "../types";

interface ExamScreenProps {
  state: ExamState;
  onUpdateState: (state: ExamState) => void;
  onBack: () => void;
  onReset: () => void;
  onSubmit: () => void;
}

export default function ExamScreen({
  state,
  onUpdateState,
  onBack,
  onReset,
  onSubmit,
}: ExamScreenProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  const totalQ = state.questionOrder.length;
  const currentQIdx = state.questionOrder[state.currentIndex];
  const currentQ = questions[currentQIdx];
  const progress = ((state.currentIndex + 1) / totalQ) * 100;
  const answeredCount = state.answers.filter((a) => a !== null).length;
  const selectedAnswer = state.answers[state.currentIndex];

  function handleSelect(index: number) {
    const newAnswers = [...state.answers];
    newAnswers[state.currentIndex] = index;
    const updated = { ...state, answers: newAnswers };
    if (state.currentIndex < totalQ - 1) {
      updated.currentIndex = state.currentIndex + 1;
    }
    onUpdateState(updated);
  }

  function handlePrev() {
    if (state.currentIndex > 0) {
      onUpdateState({ ...state, currentIndex: state.currentIndex - 1 });
    }
  }

  function handleNext() {
    if (state.currentIndex < totalQ - 1) {
      onUpdateState({ ...state, currentIndex: state.currentIndex + 1 });
    }
  }

  if (confirmReset) {
    return (
      <div className="confirm-dialog-overlay">
        <div className="confirm-dialog">
          <h3>Thi lại từ đầu?</h3>
          <p>Toàn bộ bài thi sẽ bị xóa và câu hỏi sẽ bị xáo trộn lại. Bạn có chắc không?</p>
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
              Thi lại
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (confirmSubmit) {
    const unanswered = state.answers.filter((a) => a === null).length;
    return (
      <div className="confirm-dialog-overlay">
        <div className="confirm-dialog">
          <h3>Nộp bài?</h3>
          {unanswered > 0 ? (
            <p>Bạn còn <strong>{unanswered} câu</strong> chưa trả lời. Bạn có muốn nộp bài không?</p>
          ) : (
            <p>Bạn đã hoàn thành tất cả {totalQ} câu. Nộp bài ngay?</p>
          )}
          <div className="confirm-buttons">
            <button className="btn-cancel" onClick={() => setConfirmSubmit(false)}>
              Hủy
            </button>
            <button
              className="btn-confirm-submit"
              onClick={() => {
                setConfirmSubmit(false);
                onSubmit();
              }}
            >
              Nộp bài
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen">
      <div className="top-bar">
        <button className="top-btn" onClick={onBack}>
          <ChevronLeft size={20} />
          <span>Thoát</span>
        </button>
        <div className="top-center">
          <span className="top-label">Thi Thử</span>
        </div>
        <button className="top-btn top-btn-right exam-reset-btn" onClick={() => setConfirmReset(true)}>
          <RotateCcw size={16} />
          <span>Thi lại</span>
        </button>
      </div>

      <div className="progress-bar-wrap">
        <div className="progress-bar-track">
          <div className="progress-bar-fill exam-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="progress-text">
          <span>Câu {state.currentIndex + 1}/{totalQ}</span>
          <span>Đã làm: {answeredCount}/{totalQ}</span>
        </div>
      </div>

      <div className="question-card exam-card">
        <div className="question-number exam-num">Câu {state.currentIndex + 1}</div>
        <div className="question-text">{currentQ.question}</div>
      </div>

      <div className="options-list options-stretch">
        {currentQ.options.map((opt, i) => {
          const isSelected = selectedAnswer === i;
          return (
            <button
              key={i}
              className={`option-btn ${isSelected ? "option-exam-selected" : "option-default"}`}
              onClick={() => handleSelect(i)}
            >
              <span className="option-letter">{String.fromCharCode(65 + i)}</span>
              <span className="option-text">{opt}</span>
            </button>
          );
        })}
      </div>

      <div className="exam-nav-row">
        <button
          className="exam-nav-btn"
          onClick={handlePrev}
          disabled={state.currentIndex === 0}
        >
          ‹ Câu trước
        </button>
        <button
          className="exam-nav-btn"
          onClick={handleNext}
          disabled={state.currentIndex === totalQ - 1}
        >
          Câu sau ›
        </button>
      </div>

      <div className="bottom-action">
        <button className="btn-submit" onClick={() => setConfirmSubmit(true)}>
          Nộp bài ({answeredCount}/{totalQ})
        </button>
      </div>
    </div>
  );
}
