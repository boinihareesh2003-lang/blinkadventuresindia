import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function BookingStatusChart({ bookings }) {
  const pending = bookings.filter(
    (b) => (b.status || "").toLowerCase() === "pending"
  ).length;

  const confirmed = bookings.filter(
    (b) => (b.status || "").toLowerCase() === "confirmed"
  ).length;

  const contacted = bookings.filter(
    (b) => (b.status || "").toLowerCase() === "contacted"
  ).length;

  const data = {
    labels: ["Pending", "Confirmed", "Contacted"],
    datasets: [
      {
        data: [pending, confirmed, contacted],

        backgroundColor: [
          "#facc15",
          "#22c55e",
          "#3b82f6",
        ],

        borderColor: "#ffffff",
        borderWidth: 3,
        hoverOffset: 25,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "top",

        labels: {
          color: "#334155",
          font: {
            size: 14,
            weight: "bold",
          },
        },
      },
    },
  };

return (
  <div
    style={{
      background: "#fff",
      padding: "25px",
      borderRadius: "18px",
      marginTop: "30px",
      boxShadow: "0 10px 30px rgba(0,0,0,.08)",
    }}
  >
    <h3
      style={{
        marginBottom: "25px",
        color: "#0f172a",
        textAlign: "center",
      }}
    >
      🥧 Booking Status
    </h3>

    <div
      style={{
        width: "320px",
        height: "320px",
        margin: "0 auto",
      }}
    >
      <Pie
        data={data}
        options={options}
      />
    </div>

  </div>
);
}

export default BookingStatusChart;