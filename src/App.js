import { useState } from 'react';
import getRecommendation from './API';
import activities from './data.json';
import './App.css';

function App() {
  console.log("키 확인:", process.env.REACT_APP_GROQ_API_KEY);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [major, setMajor] = useState("");
  const [region, setRegion] = useState("");

  const handleSubmit = async (userProfile) => {
    setLoading(true);
    try {
      const userProfile = { major, interests: "AI", region };
      const recommendation = await getRecommendation(userProfile, activities);
      setResult(recommendation);
    } catch (error) {
      setResult(error.message);  // 에러 메시지를 화면에 표시
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <div className="header">
        <span className="header-tag">AI 대외활동 추천</span>
        <h1>나에게 맞는<br />대외활동 찾기</h1>
        <p>전공과 지역을 선택하면 AI가 딱 맞는 활동을 추천해드려요</p>
      </div>

      <div className="card">
        <div className="form-group">
          <label>전공</label>
          <select onChange={(e) => setMajor(e.target.value)}>
            <option value="">전공을 선택하세요</option>
            <option value="AI·컴퓨터공학">AI·컴퓨터공학</option>
            <option value="경영·경제">경영·경제</option>
            <option value="디자인">디자인</option>
            <option value="인문·사회">인문·사회</option>
          </select>
        </div>

        <div className="form-group">
          <label>지역</label>
          <select onChange={(e) => setRegion(e.target.value)}>
            <option value="">지역을 선택하세요</option>
            <option value="부산">부산</option>
            <option value="경남">경남</option>
            <option value="대구">대구</option>
            <option value="광주">광주</option>
          </select>
        </div>

        <button
          className="btn"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "AI가 분석 중..." : "추천받기"}
        </button>
      </div>

      {loading && <div className="loading">딱 맞는 대외활동을 찾고 있어요...</div>}

      {result && (
        <div className="result-card">
          <h2>AI 추천 결과</h2>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}

export default App;