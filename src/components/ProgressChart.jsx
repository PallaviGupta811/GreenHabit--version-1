import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function ProgressChart({ completed }) {
  const data = {
    labels: ["Completed", "Remaining"],

    datasets: [
      {
        label: "Habits",

        data: [completed, 8 - completed],
      },
    ],
  };

  return (
    <div
      style={{
        background: "white",
        padding: "30px",
        borderRadius: "15px",
        marginTop: "40px",
      }}
    >
      <Bar data={data} />
    </div>
  );
}

export default ProgressChart;