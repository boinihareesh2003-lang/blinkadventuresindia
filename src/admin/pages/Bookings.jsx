import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import BookingModal from "../components/BookingModal";
import SEO from "../../components/SEO";
import "../styles/admin.css";
import { exportBookingsToExcel } from "../utils/exportBookings";

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/bookings");
      const data = await res.json();

      if (data.success) {
        setBookings(data.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    return (
      booking.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      booking.phone?.includes(search) ||
      booking.email?.toLowerCase().includes(search.toLowerCase())
    );
  });
const updateStatus = async (id, status) => {
  try {
    const res = await fetch(
      `http://localhost:5000/api/bookings/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      }
    );

    const data = await res.json();

    if (data.success) {
      fetchBookings();
    } else {
      alert("Failed to update booking");
    }
  } catch (err) {
    console.log(err);
  }
};
  return (
    <div className="admin-layout">
      <SEO title="Admin Bookings | Blink Adventures India" robots="noindex, nofollow" />
      <Sidebar />

      <main className="admin-content">
        <Topbar
  title="Bookings"
  subtitle="Manage all customer bookings."
/>
         

        <div className="table-container">
          <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  }}
>
  <h2 style={{ fontSize: "28px", fontWeight: "700", color: "#111827" }}>
    All Bookings
  </h2>

  <div
    style={{
      display: "flex",
      gap: "15px",
      alignItems: "center",
    }}
  >
    <input
      type="text"
      placeholder="🔍 Search by Name, Phone or Email..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        width: "350px",
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid #ddd",
        fontSize: "15px",
        outline: "none",
      }}
    />

    <button
      className="add-btn"
      onClick={() => exportBookingsToExcel(filteredBookings)}
    >
      📥 Export Excel
    </button>
  </div>
</div>

          {loading ? (
            <h3>Loading...</h3>
          ) : (
            <table className="booking-table">
              <thead>
            <tr>
              <th>Name</th>
               <th>Phone</th>
               <th>Email</th>
               <th>Trip</th>
               <th>People</th>
                <th>Status</th>
                 <th>Action</th>
            </tr>
              </thead>

              <tbody>
                {filteredBookings.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      style={{
                        textAlign: "center",
                        padding: "30px",
                        fontWeight: "bold",
                      }}
                    >
                      No bookings found.
                    </td>
                  </tr>
                ) : (
                  filteredBookings.map((booking) => (
                  <tr key={booking._id}>
  <td>{booking.fullName}</td>

  <td>{booking.phone}</td>

  <td>{booking.email}</td>

  <td>{booking.destination?.title || "N/A"}</td>

  <td>{booking.numberOfTravelers || "-"}</td>

  <td>
    <select
      value={booking.status}
      onChange={(e) =>
        updateStatus(booking._id, e.target.value)
      }
      className="status-select"
    >
      <option value="Pending">Pending</option>
      <option value="Contacted">Contacted</option>
      <option value="Confirmed">Confirmed</option>
    </select>
  </td>

  <td>
    <button
      className="view-btn"
      onClick={() => setSelectedBooking(booking)}
    >
      View
    </button>
  </td>
</tr>   
                  
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
        <BookingModal
  booking={selectedBooking}
  onClose={() => setSelectedBooking(null)}
/>
      </main>
    </div>
  );
}

export default Bookings;