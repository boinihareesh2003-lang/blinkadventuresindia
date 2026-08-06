import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/tripForm.css";

function TripForm({ trip, onClose, onTripAdded }) {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    state: "",
    price: "",
    duration: "",
    featuredImage: "",
    overview: "",
    status: "active",
  });

  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (trip) {
      setFormData({
        title: trip.title || "",
        location: trip.location || "",
        state: trip.state || "",
        price: trip.price || "",
        duration: trip.duration || "",
        featuredImage: trip.featuredImage || "",
        overview: trip.overview || "",
        status: trip.status || "active",
      });

      setPreview(trip.featuredImage || "");
    }
  }, [trip]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Upload image to Cloudinary
   const uploadImage = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  setPreview(URL.createObjectURL(file));
  setUploading(true);

  const data = new FormData();
  data.append("file", file);
  data.append("upload_preset", "blinkAdventuresIndia");

  // Debug Logs
  console.log("Uploading...");
  console.log("Upload Preset:", data.get("upload_preset"));
  console.log("Selected File:", file);

  try {
    const res = await axios.post(
      "https://api.cloudinary.com/v1_1/dkljamgzd/image/upload",
      data
    );

    console.log("Image uploaded successfully");
    console.log(res.data);

    setPreview(res.data.secure_url);

    setFormData((prev) => ({
      ...prev,
      featuredImage: res.data.secure_url,
    }));

    alert("Image uploaded successfully");
  } catch (err) {
    console.log("Upload Error:");
    console.log(err);
    console.log(err.response);
    console.log(err.response?.data);

    alert("Image upload failed");
  }

  setUploading(false);
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = trip
        ? `http://localhost:5000/api/trips/${trip._id}`
        : "http://localhost:5000/api/trips";

      const method = trip ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          maxPeople: 30,
          tripType: "adventure",
          difficulty: "moderate",
          startDates: [],
          itinerary: [],
          inclusions: [],
          exclusions: [],
          galleryImages: [],
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert(trip ? "Trip Updated Successfully!" : "Trip Added Successfully!");

        onTripAdded();
        onClose();
      } else {
        alert(data.message);
      }
    } catch (err) {
  console.error("Submit Error:", err);

  if (err.response) {
    console.log("Response:", err.response.data);
  }

  alert("Server Error. Check the console.");
}
  };

  return (
    <div className="modal-overlay">
      <div className="trip-modal">

        <div className="trip-modal-header">
          <h2>{trip ? "Edit Trip" : "Add New Trip"}</h2>

          <button onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="trip-form">

          <input
            name="title"
            placeholder="Trip Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <input
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="duration"
            placeholder="Duration (Days)"
            value={formData.duration}
            onChange={handleChange}
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <div className="full-width">

            <label>Featured Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={uploadImage}
            />

            {uploading && (
              <p style={{ color: "#16a34a", marginTop: 10 }}>
                Uploading Image...
              </p>
            )}

            {preview && (
              <img
                src={preview}
                alt="preview"
                className="preview-image"
              />
            )}

          </div>

          <textarea
            className="full-width"
            rows="5"
            name="overview"
            placeholder="Trip Overview"
            value={formData.overview}
            onChange={handleChange}
            required
          />

          <div className="trip-buttons">

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
              disabled={uploading}
            >
              {uploading
                ? "Uploading..."
                : trip
                ? "Update Trip"
                : "Save Trip"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default TripForm;