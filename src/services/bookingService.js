import axios from 'axios';

/**
 * Booking API Service
 * Handles all booking-related API calls to the backend
 */

const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Create an Axios instance with base configuration
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Add request interceptor to include auth token (if needed in future)
 */
apiClient.interceptors.request.use(
  (config) => {
    // You can add authentication token here later
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Add response interceptor to handle common errors
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized - redirect to login (future implementation)
      console.error('Unauthorized access');
    }
    return Promise.reject(error);
  }
);

/**
 * Fetch all trips for the booking form dropdown
 * @returns {Promise<Array>} Array of trip objects
 */
export const fetchTrips = async () => {
  try {
    const response = await apiClient.get('/trips');
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching trips:', error);
    throw new Error('Failed to load trips. Please try again.');
  }
};

/**
 * Create a new booking
 * @param {Object} bookingData - Booking information
 * @param {string} bookingData.user - User ID (from backend login)
 * @param {string} bookingData.trip - Trip ID
 * @param {number} bookingData.numberOfPeople - Number of travelers
 * @param {string} bookingData.travelDate - Travel date (YYYY-MM-DD)
 * @param {number} bookingData.totalAmount - Total booking amount
 * @param {Object} bookingData.additionalInfo - Additional booking information
 * @param {string} bookingData.additionalInfo.fullName - Full name
 * @param {string} bookingData.additionalInfo.phone - Phone number
 * @param {string} bookingData.additionalInfo.email - Email address
 * @param {string} bookingData.additionalInfo.pickupLocation - Pickup location
 * @param {string} bookingData.additionalInfo.specialRequests - Special requests
 * @returns {Promise<Object>} Created booking object
 */
export const createBooking = async (bookingData) => {
  try {
    const response = await apiClient.post('/bookings', bookingData);
    
    if (response.data.success) {
      return response.data.data;
    } else {
      throw new Error(response.data.message || 'Failed to create booking');
    }
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message || 'Failed to submit booking. Please try again.';
    throw new Error(errorMessage);
  }
};

/**
 * Fetch a specific booking by ID
 * @param {string} bookingId - Booking ID
 * @returns {Promise<Object>} Booking object
 */
export const fetchBooking = async (bookingId) => {
  try {
    const response = await apiClient.get(`/bookings/${bookingId}`);
    return response.data.data;
  } catch (error) {
    const errorMessage = error.response?.data?.message || 'Failed to fetch booking';
    throw new Error(errorMessage);
  }
};

/**
 * Update an existing booking
 * @param {string} bookingId - Booking ID
 * @param {Object} updateData - Fields to update
 * @returns {Promise<Object>} Updated booking object
 */
export const updateBooking = async (bookingId, updateData) => {
  try {
    const response = await apiClient.put(`/bookings/${bookingId}`, updateData);
    return response.data.data;
  } catch (error) {
    const errorMessage = error.response?.data?.message || 'Failed to update booking';
    throw new Error(errorMessage);
  }
};

/**
 * Cancel a booking (soft delete)
 * @param {string} bookingId - Booking ID
 * @returns {Promise<Object>} Response from server
 */
export const cancelBooking = async (bookingId) => {
  try {
    const response = await apiClient.delete(`/bookings/${bookingId}`);
    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data?.message || 'Failed to cancel booking';
    throw new Error(errorMessage);
  }
};

export default apiClient;
