import React from "react";
import "../styles/ScoreCard.css";

const ScoreCard = ({ overallScore }) =>{
    return (
        <div className="score-csard">
            <h2> Overall Score</h2>
            <div className="score-circle">
                <span className="score-value"> {overallScore}</span>
                <span className="score-total">/  9</span>
            </div>
            <p className="score-label"> Summary of Scores </p>
        </div>
    );
};

export default ScoreCard;