import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MissionUpload from "./MissionUpload/MissionUpload"; // [이름 변경]
import { MainCalendar } from "./Main Page/MainPage";
import { LandingPage } from "./Landing Page/LandingPage";

// [수정] 라우터 설정 변경
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/mainpage" element={<MainCalendar />} />
        {/* [수정] 경로와 컴포넌트 이름 변경 */}
        <Route path="/mission/:day" element={<MissionUpload />} />
      </Routes>
    </Router>
  );
};

export default App;
