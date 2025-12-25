import React from "react";
import "../styles/FeedbackSection.css";

const getFeedback = (score) => {
  if (score >= 8) return "Excellent performance with strong control.";
  if (score >= 6 && score <= 7.5) return "Good performance with minor inaccuracies.";
  return "Needs improvement.";
};

const FeedbackSection = ({ skills, overallScore }) => {
  const { pronunciation, fluency, vocabulary, grammar } = skills;

  return (
    <div className="feedback-section">
      <h2>Descriptive Feedback</h2>

      <div className="feedback-block">
        <h3>Overall</h3>
        <p>{getFeedback(overallScore)}</p>
      </div>

      <div className="feedback-grid">
        <div className="feedback-block">
          <h3>Pronunciation</h3>
          <p>{getFeedback(pronunciation)}</p>
        </div>
        <div className="feedback-block">
          <h3>Fluency</h3>
          <p>{getFeedback(fluency)}</p>
        </div>
        <div className="feedback-block">
          <h3>Vocabulary</h3>
          <p>{getFeedback(vocabulary)}</p>
        </div>
        <div className="feedback-block">
          <h3>Grammar</h3>
          <p>{getFeedback(grammar)}</p>
        </div>
      </div>
    </div>
  );
};

export default FeedbackSection;
