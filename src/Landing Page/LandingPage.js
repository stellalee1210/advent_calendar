import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

export const LandingPage = () => {
  const navigate = useNavigate();

  // 실제 카카오 로그인을 연동할 때는 Kakao SDK 초기화가 필요합니다.
  const handleKakaoLogin = () => {
    // [TODO] 실제 카카오 로그인 API 연동 위치

    // 현재는 테스트를 위해 바로 메인으로 이동
    navigate("/mainpage");
  };

  // 장식용 랜덤 박스 생성 (배경 효과)
  const [decorBoxes, setDecorBoxes] = useState([]);

  useEffect(() => {
    // 15개의 장식용 박스 생성
    const boxes = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      // 애니메이션 딜레이를 랜덤하게 주어 불규칙하게 반짝이게 함
      delay: Math.random() * 2,
      num: Math.floor(Math.random() * 24) + 1, // 1~24 랜덤 숫자
    }));
    setDecorBoxes(boxes);
  }, []);

  return (
    <div className="landing-container">
      {/* 1. 배경 장식 (랜덤하게 떠다니는 캘린더 박스들) */}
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
            매일 하나씩 열리는 행복,
            <br />
            당신의 크리스마스를 기록하세요.
          </p>
        </div>

        {/* 3. 카카오 로그인 버튼 */}
        <button className="kakao-login-btn" onClick={handleKakaoLogin}>
          카카오톡으로 3초 만에 시작하기
        </button>
      </div>
    </div>
  );
};
