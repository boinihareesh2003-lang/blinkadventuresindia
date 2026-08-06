import Booking from "../models/Booking.js";
import { asyncHandler, sendResponse, sendValidationError } from "../utils/helpers.js";

// =========================================
// GET ALL BOOKINGS
// =========================================
export const getAllBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find().sort({ createdAt: -1 });

  sendResponse(
    res,
    200,
    "Bookings retrieved successfully",
    bookings
  );
});

// =========================================
// GET BOOKING BY ID
// =========================================
export const getBookingById = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return sendResponse(res, 404, "Booking not found");
  }

  sendResponse(res, 200, "Booking retrieved successfully", booking);
});

// =========================================
// CREATE BOOKING
// =========================================
export const createBooking = asyncHandler(async (req, res) => {

  const {
    fullName,
    phone,
    email,
    destination,
    travelDate,
    numberOfTravelers,
    pickupLocation,
    specialRequests
  } = req.body;

  if (
    !fullName ||
    !phone ||
    !email ||
    !destination ||
    !travelDate ||
    !numberOfTravelers ||
    !pickupLocation
  ) {
    return sendValidationError(res, {
      message: "Please fill all required fields."
    });
  }

  const booking = await Booking.create({
    fullName,
    phone,
    email,
    destination,
    travelDate,
    numberOfTravelers,
    pickupLocation,
    specialRequests
  });

  sendResponse(
    res,
    201,
    "Booking submitted successfully",
    booking
  );
});

// =========================================
// UPDATE BOOKING STATUS
// =========================================
export const updateBooking = asyncHandler(async (req, res) => {

  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true
    }
  );

  if (!booking) {
    return sendResponse(res, 404, "Booking not found");
  }

  sendResponse(
    res,
    200,
    "Booking updated successfully",
    booking
  );
});

// =========================================
// DELETE BOOKING
// =========================================
export const deleteBooking = asyncHandler(async (req, res) => {

  const booking = await Booking.findByIdAndDelete(req.params.id);

  if (!booking) {
    return sendResponse(res, 404, "Booking not found");
  }

  sendResponse(res, 200, "Booking deleted successfully");
});