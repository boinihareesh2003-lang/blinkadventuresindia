import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import SEO from "../../components/SEO";
import "../styles/admin.css";
import StatCard from "../components/StatCard";
import Topbar from "../components/Topbar";
import RevenueChart from "../components/RevenueChart";
import BookingStatusChart from "../components/BookingStatusChart";

function Dashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  // -------------------------
  // Check Login
  // -------------------------
  useEffect(() => {
    const loggedIn = localStorage.getItem("adminLoggedIn");

    if (!loggedIn) {
      navigate("/admin-login");
    }
  }, [navigate]);

  // -------------------------
  // Fetch Data
  // -------------------------
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/bookings");
        const data = await res.json();

        if (data.success) {
          setBookings(data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const fetchTrips = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/trips");
        const data = await res.json();

        if (data.success) {
          setTrips(data.data);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchBookings();
    fetchTrips();
  }, []);

  // -------------------------
  // Logout
  // -------------------------
  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/admin-login");
  };

  // -------------------------
  // Statistics
  // -------------------------
  const totalBookings = bookings.length;

  const pendingBookings = bookings.filter(
    (b) => (b.status || b.bookingStatus || "").toLowerCase() === "pending"
  ).length;

  const confirmedBookings = bookings.filter(
    (b) => (b.status || b.bookingStatus || "").toLowerCase() === "confirmed"
  ).length;

  const contactedBookings = bookings.filter(
    (b) => (b.status || "").toLowerCase() === "contacted"
  ).length;

  const activeTrips = trips.filter(
    (trip) => trip.status === "active"
  ).length;


  const totalRevenue = bookings.reduce((total, booking) => {
  // Only count confirmed bookings
  if ((booking.status || "").toLowerCase() !== "confirmed") {
    return total;
  }

  const price = Number(booking.destination?.price || 0);
  const travelers = Number(booking.numberOfTravelers || 1);

  return total + price * travelers;
}, 0);


  const totalCustomers = bookings.length;

  return (
    <div className="admin-layout">
      <SEO title="Admin Dashboard | Blink Adventures India" robots="noindex, nofollow" />
      <Sidebar />

      <main className="admin-content">

        <Topbar
  title="Dashboard"
  subtitle="Welcome back 👋 Manage your bookings, trips and customers."
  handleLogout={handleLogout}
/>

         

        {/* Dashboard Cards */}

        <div className="stats-grid">

          <StatCard
            icon="📋"
            iconClass="green"
            value={totalBookings}
            title="Total Bookings"
          />

          <StatCard
            icon="⏳"
            iconClass="yellow"
            value={pendingBookings}
            title="Pending"
          />

          <StatCard
            icon="📞"
            iconClass="blue"
            value={contactedBookings}
            title="Contacted"
          />

          <StatCard
            icon="✅"
            iconClass="purple"
            value={confirmedBookings}
            title="Confirmed"
          />

          <StatCard
            icon="💰"
            iconClass="green"
            value={`₹${totalRevenue.toLocaleString()}`}
            title="Revenue"
          />

          <StatCard
            icon="🗺️"
            iconClass="blue"
            value={activeTrips}
            title="Active Trips"
          />

          <StatCard
            icon="👥"
            iconClass="purple"
            value={totalCustomers}
            title="Customers"
          />

          <StatCard
            icon="🌍"
            iconClass="yellow"
            value={trips.length}
            title="Total Trips"
          />

        </div>

        {/* Latest Bookings */}

        <div className="table-container">

          <div className="table-header">
            <h2>Latest Bookings</h2>

            <span className="record-badge">
              {totalBookings} Records
            </span>
          </div>

          {loading ? (
            <div className="loading">
              Loading...
            </div>
          ) : (
            <table className="booking-table">

              <thead>
                <tr>
                  <th>Name</th>
                  <th>Trip</th>
                  <th>People</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {bookings.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      style={{
                        textAlign: "center",
                        padding: "30px",
                      }}
                    >
                      No Bookings Found
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking) => {
                    const name =
                      booking.fullName || "Unknown";

                    const trip =
                      booking.destination?.title ||
                      booking.trip?.title ||
                      "N/A";

                    const people =
                      booking.numberOfTravelers ||
                      booking.numberOfPeople ||
                      "-";

                    const date = booking.travelDate
                      ? new Date(
                          booking.travelDate
                        ).toLocaleDateString()
                      : "-";

                    const status =
                      booking.status ||
                      booking.bookingStatus ||
                      "Pending";

                    return (
                      <tr key={booking._id}>

                        <td>{name}</td>

                        <td>{trip}</td>

                        <td>{people}</td>

                        <td>{date}</td>

                        <td>
                          <span
                            className={`status ${status.toLowerCase()}`}
                          >
                            {status}
                          </span>
                        </td>

                      </tr>
                    );
                  })
                )}

              </tbody>

            </table>
          )}

        </div>
        
         {/* Monthly Revenue Chart */}
        <RevenueChart bookings={bookings} />
        <BookingStatusChart bookings={bookings} />

      </main>
    </div>
  );
}

export default Dashboard;