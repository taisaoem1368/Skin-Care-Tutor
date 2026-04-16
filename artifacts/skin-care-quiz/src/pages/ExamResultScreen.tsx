import { useState } from "react";
import { ChevronLeft, RotateCcw } from "lucide-react";
import { questions } from "../data/questions";
import { ExamState } from "../types";

interface ExamResultScreenProps {
  state: ExamState;
  onReset: () => void;
  onGoHome: () => void;
}

export default function ExamResultScreen({
  state,
  onReset,
  onGoHome,
}: ExamResultScreenProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [detailIndex, setDetailIndex] = useState<number | null>(null);

  const correctCount = state.questionOrder.filter(
    (qIdx, i) => state.answers[i] === questions[qIdx].correctIndex
  ).length;
  const wrongCount = state.questionOrder.length - correctCount;
  const percent = Math.round((correctCount / state.questionOrder.length) * 100);

  if (detailIndex !== null) {
    const qIdx = state.questionOrder[detailIndex];
    const q = questions[qIdx];
    const userAnswer = state.answers[detailIndex];
    const isCorrect = userAnswer === q.correctIndex;

    return (
      <div className="screen">
        <div className="top-bar">
          <button className="top-btn" onClick={() => setDetailIndex(null)}>
            <ChevronLeft size={20} />
            <span>Quay lại</span>
          </button>
          <div className="top-center">
            <span className="top-label">Chi tiết câu {detailIndex + 1}</span>
          </div>
          <div style={{ width: 80 }} />
        </div>

        <div className="question-card" style={{ marginTop: 12 }}>
          <div className="question-number">Câu {detailIndex + 1}</div>
          <div className="question-text">{q.question}</div>
        </div>

        <div className="options-list options-stretch">
          {q.options.map((opt, i) => {
            let cls = "option-default";
            if (i === q.correctIndex) cls = "option-correct";
            else if (i === userAnswer && userAnswer !== q.correctIndex) cls = "option-wrong";
            return (
              <div key={i} className={`option-btn ${cls}`} style={{ cursor: "default" }}>
                <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                <span className="option-text">{opt}</span>
              </div>
            );
          })}
        </div>

        <div className="bottom-action">
          {isCorrect ? (
            <div className="result-tag correct-tag">Bạn đã trả lời đúng</div>
          ) : (
            <div className="result-tag wrong-tag">
              Bạn chọn: {userAnswer !== null ? String.fromCharCode(65 + (userAnswer as number)) : "Chưa chọn"} —
              Đáp án đúng: {String.fromCharCode(65 + q.correctIndex)}
            </div>
          )}
        </div>
      </div>
    );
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

  return (
    <div className="screen">
      <div className="top-bar">
        <button className="top-btn" onClick={onGoHome}>
          <ChevronLeft size={20} />
          <span>Trang chủ</span>
        </button>
        <div className="top-center">
          <span className="top-label">Kết quả thi thử</span>
        </div>
        <button className="top-btn top-btn-right exam-reset-btn" onClick={() => setConfirmReset(true)}>
          <RotateCcw size={16} />
          <span>Thi lại</span>
        </button>
      </div>

      <div className="screen-scroll-body">
        <div className="result-summary">
          <div className={`result-circle ${percent >= 70 ? "circle-pass" : "circle-fail"}`}>
            <div className="result-circle-inner">
              <span className="result-score">{correctCount}/{state.questionOrder.length}</span>
              <span className="result-score-label">{percent}%</span>
            </div>
          </div>
          <div className={`result-verdict ${percent >= 70 ? "verdict-pass" : "verdict-fail"}`}>
            {percent >= 70 ? "Đạt yêu cầu" : "Cần ôn thêm"}
          </div>
          <div className="result-stats">
            <div className="stat-item stat-correct">
              <span className="stat-num">{correctCount}</span>
              <span className="stat-name">Câu đúng</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item stat-wrong">
              <span className="stat-num">{wrongCount}</span>
              <span className="stat-name">Câu sai</span>
            </div>
          </div>
        </div>

        <div className="result-grid-title">Bấm vào ô để xem chi tiết</div>

        <div className="result-grid">
          {state.questionOrder.map((qIdx, i) => {
            const isCorrect = state.answers[i] === questions[qIdx].correctIndex;
            return (
              <button
                key={i}
                className={`result-cell ${isCorrect ? "cell-correct" : "cell-wrong"}`}
                onClick={() => setDetailIndex(i)}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
