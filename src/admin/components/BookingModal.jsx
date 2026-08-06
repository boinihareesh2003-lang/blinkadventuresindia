import "../styles/modal.css";
import { generateInvoice } from "../utils/generateInvoice";

function BookingModal({ booking, onClose }) {
  if (!booking) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">

        <div className="modal-header">
          <h2>Booking Details</h2>

          <button
            className="close-btn"
            onClick={onClose}
          >
            ✖
          </button>
        </div>

        <div className="modal-body">

          <div className="detail">
            <span>Name</span>
            <strong>{booking.fullName}</strong>
          </div>

          <div className="detail">
            <span>Phone</span>
            <strong>{booking.phone}</strong>
          </div>

          <div className="detail">
            <span>Email</span>
            <strong>{booking.email}</strong>
          </div>

          <div className="detail">
            <span>Trip</span>
            <strong>{booking.destination?.title || booking.trip?.title || "N/A"}</strong>
          </div>

          <div className="detail">
            <span>Travel Date</span>
            <strong>
              {booking.travelDate
                ? new Date(booking.travelDate).toLocaleDateString()
                : "-"}
            </strong>
          </div>

          <div className="detail">
            <span>Travelers</span>
            <strong>{booking.numberOfTravelers || "-"}</strong>
          </div>

          <div className="detail">
            <span>Pickup</span>
            <strong>{booking.pickupLocation || "-"}</strong>
          </div>

          <div className="detail">
            <span>Status</span>

            <strong className={`status ${(booking.status || "Pending").toLowerCase()}`}>
              {booking.status || "Pending"}
            </strong>
          </div>

          <div className="detail-full">
            <span>Special Requests</span>

            <p>
              {booking.specialRequests || "No Special Requests"}
            </p>
          </div>

        </div>

        {/* Footer Buttons */}

        <div className="modal-footer">

          <button
            className="add-btn"
            onClick={() => generateInvoice(booking)}
          >
            📥 Download Invoice
          </button>

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Close
          </button>

        </div>

      </div>
    </div>
  );
}

export default BookingModal;