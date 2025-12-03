import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

export const LandingPage = () => {
  const navigate = useNavigate();
  const [passcode, setPasscode] = useState("");

  // 배경 장식용 랜덤 박스
  const [decorBoxes, setDecorBoxes] = useState([]);

  useEffect(() => {
    const boxes = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      delay: Math.random() * 2,
      num: Math.floor(Math.random() * 24) + 1,
    }));
    setDecorBoxes(boxes);
  }, []);

  // 숫자만 입력받는 핸들러
  const handleInputChange = (e) => {
    // 숫자가 아닌 문자는 제거
    const value = e.target.value.replace(/[^0-9]/g, "");
    if (value.length <= 6) {
      setPasscode(value);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode.length === 6) {
      // [TODO] 여기서 실제 서버로 코드가 맞는지 확인하는 로직이 필요합니다.
      // 지금은 6자리만 채우면 통과
      navigate("/mainpage");
    } else {
      alert("6자리 숫자를 정확히 입력해주세요.");
    }
  };

  const handleSignup = () => {
    // 회원가입 페이지로 이동 (라우터 설정 필요)
    alert("회원가입 페이지는 준비 중입니다! 🎄");
    // navigate('/signup');
  };

  return (
    <div className="landing-container">
      {/* 1. 배경 장식 (떠다니는 효과 유지) */}
      <div className="background-decor">
        {decorBoxes.map((box) => (
          <div
            key={box.id}
            className="decor-box"
            style={{ animationDelay: `${box.delay}s` }}
          >
            {box.num}
          </div>
        ))}
      </div>

      {/* 2. 메인 컨텐츠 영역 */}
      <div className="content-wrapper">
        <div className="title-section">
          <p className="sub-title">2025 Christmas</p>
          <h1 className="main-title">Advent Calendar</h1>
          <p className="description">
            나만의 코드를 입력하고
            <br />
            크리스마스를 시작하세요.
          </p>
        </div>

        {/* 3. 6자리 코드 입력 폼 */}
        <form onSubmit={handleLogin} className="login-form">
          <input
            type="text"
            inputMode="numeric"
            placeholder="코드 6자리 입력"
            value={passcode}
            onChange={handleInputChange}
            className="passcode-input"
            maxLength={6}
          />
          <button
            type="submit"
            className="enter-btn"
            disabled={passcode.length < 6} // 6자리 안되면 비활성화
          >
            입장하기 🎅
          </button>
        </form>

        {/* 4. 하단 회원가입 버튼 */}
        <div className="footer-section">
          <button className="signup-link-btn" onClick={handleSignup}>
            아직 코드가 없으신가요? <strong>회원가입</strong>
          </button>
        </div>
      </div>
    </div>
  );
};
