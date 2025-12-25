import React from "react";
import "../styles/ScoreBars.css";

const ScoreBars = ({ skills }) => {
  const { pronunciation, fluency, vocabulary, grammar } = skills;

  const renderBar = (label, value) => {
    const percentage = (value / 9) * 100;
    return (
      <div className="bar-row" key={label}>
        <span className="bar-label">{label}</span>
        <div className="bar-track">
          <div
            className="bar-fill"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <span className="bar-value">{value} / 9</span>
      </div>
    );
  };

  return (
    <div className="score-bars">
      <h2>Skill-wise Scores</h2>
      {renderBar("Pronunciation", pronunciation)}
      {renderBar("Fluency", fluency)}
      {renderBar("Vocabulary", vocabulary)}
      {renderBar("Grammar", grammar)}
    </div>
  );
};

export default ScoreBars;
