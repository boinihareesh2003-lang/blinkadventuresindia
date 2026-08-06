import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function RevenueChart({ bookings }) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const revenue = new Array(12).fill(0);
  bookings.forEach((booking) => {

  // Count revenue only for confirmed bookings
  if (
    !booking.travelDate ||
    (booking.status || "").toLowerCase() !== "confirmed"
  ) {
    return;
  }

  const bookingMonth = new Date(booking.travelDate).getMonth();

  const price = Number(
    booking.destination?.price ||
    booking.trip?.price ||
    0
  );

  const travelers = Number(
    booking.numberOfTravelers || 1
  );

  revenue[bookingMonth] += price * travelers;

});

  const data = {
    labels: months,
    datasets: [
      {
        label: "Revenue (₹)",
        data: revenue,
        borderColor: "#22c55e",
        backgroundColor: "rgba(34,197,94,0.25)",
        fill: true,
        tension: 0.45,
        borderWidth: 4,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointBackgroundColor: "#16a34a",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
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

    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: "#64748b",
        },
        grid: {
          color: "#e5e7eb",
        },
      },

      x: {
        ticks: {
          color: "#64748b",
        },
        grid: {
          display: false,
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
        height: "420px",
      }}
    >
      <h3
        style={{
          marginBottom: "20px",
          color: "#0f172a",
        }}
      >
        📈 Monthly Revenue
      </h3>

      <Line data={data} options={options} />
    </div>
  );
}

export default RevenueChart;