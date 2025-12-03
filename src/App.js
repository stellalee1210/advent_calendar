import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import MissionUpload from "./MissionUpload/MissionUpload"; // [이름 변경]
import "./App.css";

const MainCalendar = () => {
  const [messages, setMessages] = useState([]);
  const [todayStr, setTodayStr] = useState("");
  const [dDayStr, setDDayStr] = useState("");
  const [openedDoors, setOpenedDoors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // ... (기존 날짜 계산 및 fetch 로직 동일) ...
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    setTodayStr(`${year}-${month}-${day}`);

    const xmas = new Date(year, 11, 25);
    const diff = xmas - now;
    const diffDays = Math.ceil(diff / (1000 * 60 * 60 * 24));
    setDDayStr(
      diffDays > 0
        ? `D-${diffDays}`
        : diffDays === 0
        ? "D-Day"
        : `D+${Math.abs(diffDays)}`
    );

    fetch("/message.txt")
      .then((res) => (res.ok ? res.text() : Promise.reject()))
      .then((text) =>
        setMessages(text.split("\n").filter((line) => line.trim() !== ""))
      )
      .catch(() =>
        setMessages(Array.from({ length: 24 }, (_, i) => `선물 ${i + 1}`))
      );
  }, []);

  const handleBoxClick = (index) => {
    if (openedDoors.includes(index)) return;
    setOpenedDoors([...openedDoors, index]);
  };

  const handleVerifyClick = (e, dayNum) => {
    e.stopPropagation();
    // [수정] URL도 mission으로 변경
    navigate(`/mission/${dayNum}`);
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-content">
          <div className="d-day-badge">CHRISTMAS {dDayStr}</div>
          <div className="today-date">{todayStr}</div>
        </div>
      </nav>

      <main className="calendar-grid">
        {Array.from({ length: 24 }).map((_, index) => {
          const dayNum = index + 1;
          const isOpened = openedDoors.includes(index);
          const message = messages[index] || "Happy Holidays!";

          return (
            <div
              key={index}
              className={`grid-item ${isOpened ? "opened" : ""}`}
              onClick={() => handleBoxClick(index)}
            >
              <div className="card-inner">
                <div className="card-front">{dayNum}</div>
                <div className="card-back">
                  <span className="message-text">{message}</span>
                  <button
                    className="verify-btn"
                    onClick={(e) => handleVerifyClick(e, dayNum)}
                  >
                    인증하기
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
};

// [수정] 라우터 설정 변경
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainCalendar />} />
        {/* [수정] 경로와 컴포넌트 이름 변경 */}
        <Route path="/mission/:day" element={<MissionUpload />} />
      </Routes>
    </Router>
  );
};

export default App;
