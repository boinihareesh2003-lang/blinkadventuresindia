import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    destination: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Trip",
      required: true,
    },

    travelDate: {
      type: Date,
      required: true,
    },

    numberOfTravelers: {
      type: Number,
      required: true,
      min: 1,
    },

    pickupLocation: {
      type: String,
      required: true,
      trim: true,
    },

    specialRequests: {
      type: String,
      default: "",
      trim: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Contacted", "Confirmed"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

// Automatically include trip details whenever bookings are fetched
bookingSchema.pre(/^find/, function () {
  this.populate("destination");
});

export default mongoose.model("Booking", bookingSchema);