import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";
import "../styles/ScoreCard.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const ScoreChart = ({ skills }) => {
  const labels = ["Pronunciation", "Fluency", "Vocabulary", "Grammar"];
  const dataValues = [
    skills.pronunciation,
    skills.fluency,
    skills.vocabulary,
    skills.grammar
  ];

  const data = {
    labels,
    datasets: [
      {
        label: "Scores (0-9)",
        data: dataValues,
        backgroundColor: "#3b82f6"
      }
    ]
  };

  const options = {
    responsive: true,
    scales: {
      y: {
        suggestedMin: 0,
        suggestedMax: 9
      }
    }
  };

  return (
    <div className="score-chart">
      <h2>Score Chart</h2>
      <Bar data={data} options={options} />
    </div>
  );
};

export default ScoreChart;
