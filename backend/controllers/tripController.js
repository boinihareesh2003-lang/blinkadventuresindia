import Trip from '../models/Trip.js';
import { asyncHandler, sendResponse, sendValidationError, generateSlug } from '../utils/helpers.js';

// GET all trips
export const getAllTrips = asyncHandler(async (req, res) => {
  const trips = await Trip.find({ status: 'active' });

  if (!trips || trips.length === 0) {
    return sendResponse(res, 404, 'No trips found');
  }

  sendResponse(res, 200, 'Trips retrieved successfully', trips);
});

// GET trip by ID
export const getTripById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const trip = await Trip.findById(id);

  if (!trip) {
    return sendResponse(res, 404, 'Trip not found');
  }

  sendResponse(res, 200, 'Trip retrieved successfully', trip);
});

// CREATE new trip
export const createTrip = asyncHandler(async (req, res) => {
  const {
    title,
    location,
    state,
    duration,
    price,
    discountPrice,
    tripType,
    difficulty,
    maxPeople,
    startDates,
    itinerary,
    inclusions,
    exclusions,
    galleryImages,
    featuredImage,
    overview,
    cancellationPolicy,
  } = req.body;

  // Validation
  if (
    !title ||
    !location ||
    !state ||
    !duration ||
    !price ||
    !tripType ||
    !maxPeople ||
    !featuredImage ||
    !overview
  ) {
    return sendValidationError(res, {
      message: 'Please provide all required fields',
    });
  }

  // Generate slug
  const slug = generateSlug(title);

  // Check if slug already exists
  const existingTrip = await Trip.findOne({ slug });
  if (existingTrip) {
    return sendResponse(res, 409, 'Trip with this title already exists');
  }

  // Create new trip
  const newTrip = await Trip.create({
    title,
    slug,
    location,
    state,
    duration,
    price,
    discountPrice,
    tripType,
    difficulty,
    maxPeople,
    startDates: startDates || [],
    itinerary: itinerary || [],
    inclusions: inclusions || [],
    exclusions: exclusions || [],
    galleryImages: galleryImages || [],
    featuredImage,
    overview,
    cancellationPolicy,
  });

  sendResponse(res, 201, 'Trip created successfully', newTrip);
});

// UPDATE trip
export const updateTrip = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const trip = await Trip.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!trip) {
    return sendResponse(res, 404, 'Trip not found');
  }

  sendResponse(res, 200, 'Trip updated successfully', trip);
});

// DELETE trip
export const deleteTrip = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const trip = await Trip.findByIdAndDelete(id);

  if (!trip) {
    return sendResponse(res, 404, 'Trip not found');
  }

  sendResponse(res, 200, 'Trip deleted successfully');
});
