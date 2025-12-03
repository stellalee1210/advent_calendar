import React from "react"; // React import 추가 확인
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MissionUpload from "./MissionUpload/MissionUpload"; // 파일 경로에 따라 조정 필요
import { MainCalendar } from "./Main Page/MainPage"; // 파일 경로에 따라 조정 필요
import { LandingPage } from "./Landing Page/LandingPage"; // 파일 경로에 따라 조정 필요
import SignUpPage from "./SignUp Page/SignUp"; // [추가] 회원가입 페이지 import

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<SignUpPage />} />{" "}
        {/* [추가] 라우트 연결 */}
        <Route path="/mainpage" element={<MainCalendar />} />
        <Route path="/mission/:day" element={<MissionUpload />} />
      </Routes>
    </Router>
  );
};

export default App;
