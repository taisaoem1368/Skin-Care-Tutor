import { BookOpen, ClipboardList } from "lucide-react";

interface HomeScreenProps {
  onStudy: () => void;
  onExam: () => void;
}

export default function HomeScreen({ onStudy, onExam }: HomeScreenProps) {
  return (
    <div className="home-screen">
      <div className="home-header">
        <div className="home-logo">
          <div className="logo-icon">💆</div>
        </div>
        <h1 className="home-title">Chăm Sóc Da</h1>
        <p className="home-subtitle">Đề cương ôn tập chuyên ngành</p>
        <div className="home-badge">60 câu hỏi</div>
      </div>

      <div className="home-buttons">
        <button className="btn-study" onClick={onStudy}>
          <div className="btn-icon-wrap">
            <BookOpen size={28} strokeWidth={2} />
          </div>
          <div className="btn-text">
            <span className="btn-label">Ôn Tập</span>
            <span className="btn-desc">Học từng câu, xem đáp án ngay</span>
          </div>
          <div className="btn-arrow">›</div>
        </button>

        <button className="btn-exam" onClick={onExam}>
          <div className="btn-icon-wrap">
            <ClipboardList size={28} strokeWidth={2} />
          </div>
          <div className="btn-text">
            <span className="btn-label">Thi Thử</span>
            <span className="btn-desc">60 câu ngẫu nhiên, nộp bài cuối</span>
          </div>
          <div className="btn-arrow">›</div>
        </button>
      </div>

      <div className="home-footer">
        <p>Học chăm chỉ, kiến thức sẽ thuộc về bạn</p>
      </div>
    </div>
  );
}
