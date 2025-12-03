import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./SignUp.css";

const SignUpPage = () => {
  const navigate = useNavigate();

  // 입력 상태 관리
  const [formData, setFormData] = useState({
    nickname: "",
    passcode: "",
    confirmPasscode: "",
    calendarTitle: "", // 선택 항목
  });

  // 배경 장식용 (랜딩 페이지와 동일한 효과)
  const [decorBoxes, setDecorBoxes] = useState([]);

  useEffect(() => {
    const boxes = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      delay: Math.random() * 2,
      num: Math.floor(Math.random() * 24) + 1,
    }));
    setDecorBoxes(boxes);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // 숫자 코드 입력 시 숫자만 허용 및 6자리 제한
    if (name === "passcode" || name === "confirmPasscode") {
      const numericValue = value.replace(/[^0-9]/g, "");
      if (numericValue.length <= 6) {
        setFormData((prev) => ({ ...prev, [name]: numericValue }));
      }
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 유효성 검사
    if (!formData.nickname.trim()) {
      alert("닉네임을 입력해주세요.");
      return;
    }
    if (formData.passcode.length !== 6) {
      alert("숫자 코드는 6자리여야 합니다.");
      return;
    }
    if (formData.passcode !== formData.confirmPasscode) {
      alert("숫자 코드가 일치하지 않습니다.");
      return;
    }

    // [TODO] 실제 서버 통신 대신 로컬스토리지에 저장 (데모용)
    const userProfile = {
      nickname: formData.nickname,
      calendarTitle:
        formData.calendarTitle || `${formData.nickname}의 크리스마스`,
      passcode: formData.passcode,
    };
    localStorage.setItem("user_profile", JSON.stringify(userProfile));

    alert(
      `환영합니다, ${formData.nickname}님! \n크리스마스 준비가 완료되었습니다. 🎄`
    );
    navigate("/"); // 로그인 화면으로 이동
  };

  return (
    <div className="signup-container">
      {/* 배경 장식 */}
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

      <div className="signup-wrapper">
        <header className="signup-header">
          <button className="back-btn" onClick={() => navigate("/")}>
            ← 뒤로가기
          </button>
          <h1 className="signup-title">회원가입</h1>
          <p className="signup-desc">나만의 어드벤트 캘린더를 만들어보세요.</p>
        </header>

        <form onSubmit={handleSubmit} className="signup-form">
          {/* 1. 닉네임 */}
          <div className="form-group">
            <label>닉네임 (필수)</label>
            <input
              type="text"
              name="nickname"
              placeholder="예: 산타할아버지"
              value={formData.nickname}
              onChange={handleChange}
              maxLength={10}
            />
          </div>

          {/* 2. 6자리 코드 (비밀번호 역할) */}
          <div className="form-group">
            <label>숫자 코드 6자리 (필수)</label>
            <input
              type="password"
              name="passcode"
              inputMode="numeric"
              placeholder="로그인에 사용할 숫자 6자리"
              value={formData.passcode}
              onChange={handleChange}
              className="code-input"
            />
          </div>

          <div className="form-group">
            <label>숫자 코드 확인</label>
            <input
              type="password"
              name="confirmPasscode"
              inputMode="numeric"
              placeholder="한 번 더 입력해주세요"
              value={formData.confirmPasscode}
              onChange={handleChange}
              className={`code-input ${
                formData.passcode &&
                formData.confirmPasscode &&
                formData.passcode !== formData.confirmPasscode
                  ? "error"
                  : ""
              }`}
            />
            {formData.passcode &&
              formData.confirmPasscode &&
              formData.passcode !== formData.confirmPasscode && (
                <span className="error-msg">코드가 일치하지 않습니다.</span>
              )}
          </div>

          <button type="submit" className="submit-signup-btn">
            가입 완료 🎁
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUpPage;
