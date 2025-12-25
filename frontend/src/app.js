import React, { useEffect, useState } from "react";
import ScoreCard from "./components/ScoreCard";
import ScoreBars from "./components/ScoreBars";
import FeedbackSection from "./components/FeedbackSection";
import ScoreChart from "./components/ScoreChart";
import "./styles/App.css";

function App() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/report")
      .then((res) => res.json())
      .then((data) => {
        console.log("API data =", data); // debug
        setReport(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="app-container">Loading...</div>;
  }

  if (!report) {
    return <div className="app-container">No report data found.</div>;
  }

  const { overallScore, skills, studentName, testDate } = report;

  return (
    <div className="app-container">
      <h1 className="title">Student Speaking Assessment Report</h1>
      <p className="subtitle">
        Student: <strong>{studentName}</strong> | Date: {testDate}
      </p>

      <div className="top-section">
        <ScoreCard overallScore={overallScore} />
        <ScoreBars skills={skills} />
      </div>

      <div className="bottom-section">
        <ScoreChart skills={skills} />
        <FeedbackSection skills={skills} overallScore={overallScore} />
      </div>
    </div>
  );
}

export default App;
