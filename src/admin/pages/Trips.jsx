import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import TripForm from "../components/TripForm";
import SEO from "../../components/SEO";
import "../styles/admin.css";

function Trips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTrip, setEditingTrip] = useState(null);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/trips");
      const data = await res.json();

      if (data.success) {
        setTrips(data.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteTrip = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this trip?"
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/trips/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (data.success) {
        alert("Trip Deleted Successfully");
        fetchTrips();
      } else {
        alert("Delete Failed");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const filteredTrips = trips.filter((trip) =>
    trip.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-layout">
      <SEO title="Admin Trips Management | Blink Adventures India" robots="noindex, nofollow" />
      <Sidebar />

      <main className="admin-content">
        <Topbar
  title="Trips Management"
  subtitle="Manage all tour packages."
/>
        

        <div className="table-container">
          <div
            className="table-header"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h2>Trips Management</h2>

            <button
              className="add-btn"
              onClick={() => setShowForm(true)}
            >
              + Add New Trip
            </button>
          </div>

          <div style={{ padding: "20px" }}>
            <input
              type="text"
              placeholder="🔍 Search Trip..."
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <table className="booking-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Trip</th>
                <th>Location</th>
                <th>Price</th>
                <th>Status</th>
                <th width="180">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    Loading...
                  </td>
                </tr>
              ) : filteredTrips.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No Trips Found
                  </td>
                </tr>
              ) : (
                filteredTrips.map((trip) => (
                  <tr key={trip._id}>
                    <td>
                      <img
                        src={trip.featuredImage}
                        alt={trip.title}
                        style={{
                          width: 70,
                          height: 50,
                          objectFit: "cover",
                          borderRadius: 8,
                        }}
                      />
                    </td>

                    <td>{trip.title}</td>

                    <td>
                      {trip.location}, {trip.state}
                    </td>

                    <td>₹{trip.price}</td>

                    <td>
                      <span
                        className={`status ${
                          trip.status === "active"
                            ? "confirmed"
                            : "pending"
                        }`}
                      >
                        {trip.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => {
                          setEditingTrip(trip);
                          setShowForm(true);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteTrip(trip._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {showForm && (
          <TripForm
    trip={editingTrip}
    onClose={() => {
        setEditingTrip(null);
        setShowForm(false);
    }}
    onTripAdded={fetchTrips}
/>
        )}
      </main>
    </div>
  );
}

export default Trips;