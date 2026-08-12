import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, MapPin, Users, Phone, Mail, MapPinIcon, FileText, ChevronDown, Loader } from 'lucide-react';
import { createBooking, fetchTrips } from '../services/bookingService';
import { useToast } from '../hooks/useToast';
import { trips as localTrips } from '../utils/tripData';
import { trackEvent } from '../utils/analytics';
import Toast from './Toast';

/**
 * BookingForm Component - Professional booking form for trips
 * Handles all fields, validation, API integration, and notifications
 */
function BookingForm() {
  const [searchParams] = useSearchParams();
  const queryTripId = searchParams.get('tripId') || '';

  // ============ STATE MANAGEMENT ============

  // Form fields state
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    destination: queryTripId,
    travelDate: '',
    numberOfTravelers: '1',
    pickupLocation: '',
    specialRequests: ''
  });

  // Validation errors state - tracks which fields have errors
  const [errors, setErrors] = useState({});

  // Loading state for form submission
  const [loading, setLoading] = useState(false);

  // Trips list for dropdown
  const [trips, setTrips] = useState([]);
  const [loadingTrips, setLoadingTrips] = useState(true);

  // Toast notifications
  const { toasts, addToast, removeToast } = useToast();

  // ============ VALIDATION RULES ============

  /**
   * Validation rules for each field
   * Each rule has: required, pattern, message
   */
  const validationRules = {
    fullName: {
      required: true,
      pattern: /^[a-zA-Z\s]{2,50}$/,
      message: 'Full name must be 2-50 characters and contain only letters'
    },
    phone: {
      required: true,
      pattern: /^[0-9]{10}$/,
      message: 'Phone number must be exactly 10 digits'
    },
    email: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Please enter a valid email address'
    },
    destination: {
      required: true,
      message: 'Please select a destination'
    },
    travelDate: {
      required: true,
      message: 'Please select a travel date'
    },
    numberOfTravelers: {
      required: true,
      pattern: /^[1-9][0-9]*$/,
      message: 'Number of travelers must be at least 1'
    },
    pickupLocation: {
      required: true,
      pattern: /^[a-zA-Z\s,]{2,100}$/,
      message: 'Pickup location must be 2-100 characters'
    },
    specialRequests: {
      required: false,
      maxLength: 500,
      message: 'Special requests must be 500 characters or less'
    }
  };

  // ============ EFFECTS ============

  /**
   * Fetch available trips when component mounts and handle query pre-selection
   */
  useEffect(() => {
    const loadTrips = async () => {
      try {
        setLoadingTrips(true);
        const tripsData = await fetchTrips();
        let finalTrips = [];

        if (tripsData && tripsData.length > 0) {
          finalTrips = tripsData;
        } else {
          // Fallback to local static data formatted like database documents
          console.log('No trips returned from API, using local trips fallback');
          finalTrips = localTrips.map(t => ({
            _id: t.id,
            title: t.title,
            location: t.location,
            price: t.price,
            slug: t.id
          }));
        }

        setTrips(finalTrips);

        // Pre-select destination from query param
        if (queryTripId) {
          const matchedTrip = finalTrips.find(t => t.slug === queryTripId || t._id === queryTripId);
          if (matchedTrip) {
            setFormData(prev => ({
              ...prev,
              destination: matchedTrip._id
            }));
          }
        }
      } catch (error) {
        console.error('Error loading trips from API, falling back to local data:', error);
        const fallbackTrips = localTrips.map(t => ({
          _id: t.id,
          title: t.title,
          location: t.location,
          price: t.price,
          slug: t.id
        }));
        
        setTrips(fallbackTrips);
        
        if (queryTripId) {
          const matchedTrip = fallbackTrips.find(t => t.slug === queryTripId || t._id === queryTripId);
          if (matchedTrip) {
            setFormData(prev => ({
              ...prev,
              destination: matchedTrip._id
            }));
          }
        }
        addToast('Using offline destination list (Backend not reachable)', 'info', 5000);
      } finally {
        setLoadingTrips(false);
      }
    };

    loadTrips();
  }, [queryTripId]);

  // ============ VALIDATION LOGIC ============

  /**
   * Validate a single field
   * @param {string} name - Field name
   * @param {string} value - Field value
   * @returns {string} Error message or empty string
   */
  const validateField = (name, value) => {
    const rule = validationRules[name];

    if (!rule) return '';

    // Check required
    if (rule.required && !value.trim()) {
      return rule.message;
    }

    // Check pattern
    if (rule.pattern && value.trim() && !rule.pattern.test(value)) {
      return rule.message;
    }

    // Check max length
    if (rule.maxLength && value.length > rule.maxLength) {
      return rule.message;
    }

    return '';
  };

  /**
   * Validate entire form
   * @returns {boolean} True if all fields are valid
   */
  const validateForm = () => {
    const newErrors = {};

    Object.keys(formData).forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ============ EVENT HANDLERS ============

  /**
   * Handle input field changes
   * Updates form state and clears error for that field
   */
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field when user starts editing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  /**
   * Handle form submission
   * Validates and sends data to backend
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
      addToast('Please fix all validation errors', 'error', 5000);
      return;
    }

    setLoading(true);

    try {
      const bookingData = {
  fullName: formData.fullName,
  phone: formData.phone,
  email: formData.email,
  destination: formData.destination,
  travelDate: formData.travelDate,
  numberOfTravelers: parseInt(formData.numberOfTravelers),
  pickupLocation: formData.pickupLocation,
  specialRequests: formData.specialRequests,
};

    await createBooking(bookingData);

const selectedTrip = trips.find(
  (trip) => trip._id === formData.destination
);

const tripName = selectedTrip ? selectedTrip.title : "Trip";

const whatsappMessage = `
*New Booking Request*

👤 Name: ${formData.fullName}

📞 Phone: ${formData.phone}

📧 Email: ${formData.email}

🏕 Trip: ${tripName}

📅 Travel Date: ${formData.travelDate}

👥 Travelers: ${formData.numberOfTravelers}

📍 Pickup: ${formData.pickupLocation}

📝 Special Requests:
${formData.specialRequests || "None"}
`;

window.open(
`https://wa.me/918522055081?text=${encodeURIComponent(whatsappMessage)}`,
"_blank"
);

addToast("Booking Submitted Successfully!", "success");
trackEvent('submit_booking_form', 'Form', tripName);
resetForm();
    } catch (error) {
      addToast(error.message || 'Failed to create booking', 'error', 5000);
      console.error('Booking error:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Reset form to initial state
   */
  const resetForm = () => {
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      destination: '',
      travelDate: '',
      numberOfTravelers: '1',
      pickupLocation: '',
      specialRequests: ''
    });
    setErrors({});
  };

  /**
   * Calculate total amount based on trip and number of travelers
   */
  const calculateTotalAmount = () => {
    const selectedTrip = trips.find((trip) => trip._id === formData.destination);
    if (!selectedTrip) return 0;

    // Handle both backend numeric price and local string price safely
    const priceRaw = selectedTrip.price;
    const pricePerPerson = typeof priceRaw === 'number'
      ? priceRaw
      : parseInt(String(priceRaw || '0').replace(/[₹,]/g, '')) || 0;
    const numberOfPeople = parseInt(formData.numberOfTravelers) || 1;

    return pricePerPerson * numberOfPeople;
  };

  // ============ RENDER ============

  return (
    <div className="min-h-screen bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
      {/* Toast Notifications Container */}
      <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none flex flex-col items-end gap-2 p-4 max-w-md mx-auto sm:right-4 sm:left-auto">
        <div className="pointer-events-auto">
          {toasts.map((toast) => (
            <Toast key={toast.id} {...toast} onClose={removeToast} />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Book Your Adventure</p>
          <h1 className="mt-3 text-4xl font-bold text-white">
            conform Your Booking
          </h1>
          <p className="mt-4 text-slate-400">
            Fill in your details and we'll get you started on an unforgettable journey.
          </p>
        </div>

        {/* Main Form Card */}
        <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Row 1: Full Name & Phone */}
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Full Name Field */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-300 mb-2">
                  Full Name *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="John Doe"
                    className={`w-full rounded-xl border-2 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition ${
                      errors.fullName
                        ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                        : 'border-slate-800 focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>
                )}
              </div>

              {/* Phone Field */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="9876543210"
                    maxLength="10"
                    className={`w-full rounded-xl border-2 bg-slate-950 pl-11 pr-4 py-3 text-sm text-white outline-none transition ${
                      errors.phone
                        ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                        : 'border-slate-800 focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* Row 2: Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                Email Address *
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="john@example.com"
                  className={`w-full rounded-xl border-2 bg-slate-950 pl-11 pr-4 py-3 text-sm text-white outline-none transition ${
                    errors.email
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                      : 'border-slate-800 focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-400">{errors.email}</p>
              )}
            </div>

            {/* Row 3: Destination Dropdown */}
            <div>
              <label htmlFor="destination" className="block text-sm font-medium text-slate-300 mb-2">
                Destination (Select Trip) *
              </label>
              <div className="relative">
                <MapPinIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none z-10" />
                <select
                  id="destination"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  disabled={loading || loadingTrips}
                  className={`w-full rounded-xl border-2 bg-slate-950 pl-11 pr-10 py-3 text-sm text-white outline-none transition appearance-none cursor-pointer ${
                    errors.destination
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                      : 'border-slate-800 focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <option value="">
                    {loadingTrips ? 'Loading destinations...' : 'Select a destination'}
                  </option>
                  {trips.map((trip) => (
                    <option key={trip._id} value={trip._id}>
                      {trip.title} - {trip.location}
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              </div>
              {errors.destination && (
                <p className="mt-1 text-xs text-red-400">{errors.destination}</p>
              )}
            </div>

            {/* Row 4: Travel Date & Number of Travelers */}
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Travel Date */}
              <div>
                <label htmlFor="travelDate" className="block text-sm font-medium text-slate-300 mb-2">
                  Travel Date *
                </label>
                <div className="relative">
                  <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                  <input
                    type="date"
                    id="travelDate"
                    name="travelDate"
                    value={formData.travelDate}
                    onChange={handleChange}
                    disabled={loading}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full rounded-xl border-2 bg-slate-950 pl-11 pr-4 py-3 text-sm text-white outline-none transition ${
                      errors.travelDate
                        ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                        : 'border-slate-800 focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  />
                </div>
                {errors.travelDate && (
                  <p className="mt-1 text-xs text-red-400">{errors.travelDate}</p>
                )}
              </div>

              {/* Number of Travelers */}
              <div>
                <label htmlFor="numberOfTravelers" className="block text-sm font-medium text-slate-300 mb-2">
                  Number of Travelers *
                </label>
                <div className="relative">
                  <Users size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                  <input
                    type="number"
                    id="numberOfTravelers"
                    name="numberOfTravelers"
                    value={formData.numberOfTravelers}
                    onChange={handleChange}
                    disabled={loading}
                    min="1"
                    max="20"
                    placeholder="1"
                    className={`w-full rounded-xl border-2 bg-slate-950 pl-11 pr-4 py-3 text-sm text-white outline-none transition ${
                      errors.numberOfTravelers
                        ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                        : 'border-slate-800 focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  />
                </div>
                {errors.numberOfTravelers && (
                  <p className="mt-1 text-xs text-red-400">{errors.numberOfTravelers}</p>
                )}
              </div>
            </div>

            {/* Row 5: Pickup Location */}
            <div>
              <label htmlFor="pickupLocation" className="block text-sm font-medium text-slate-300 mb-2">
                Pickup Location *
              </label>
              <div className="relative">
                <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  id="pickupLocation"
                  name="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="Hyderabad, Bangalore, etc."
                  className={`w-full rounded-xl border-2 bg-slate-950 pl-11 pr-4 py-3 text-sm text-white outline-none transition ${
                    errors.pickupLocation
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                      : 'border-slate-800 focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                />
              </div>
              {errors.pickupLocation && (
                <p className="mt-1 text-xs text-red-400">{errors.pickupLocation}</p>
              )}
            </div>

            {/* Row 6: Special Requests */}
            <div>
              <label htmlFor="specialRequests" className="block text-sm font-medium text-slate-300 mb-2">
                Special Requests (Optional)
              </label>
              <div className="relative">
                <FileText size={18} className="absolute left-4 top-3 text-slate-500" />
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="Any special requirements or dietary restrictions?"
                  rows="4"
                  maxLength="500"
                  className={`w-full rounded-xl border-2 bg-slate-950 pl-11 pr-4 py-3 text-sm text-white outline-none transition resize-none ${
                    errors.specialRequests
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                      : 'border-slate-800 focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                />
              </div>
              <div className="mt-1 flex justify-between">
                {errors.specialRequests && (
                  <p className="text-xs text-red-400">{errors.specialRequests}</p>
                )}
                <p className="ml-auto text-xs text-slate-500">
                  {formData.specialRequests.length}/500
                </p>
              </div>
            </div>

            {/* Price Summary */}
            {formData.destination && (
              <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Estimated Total:</span>
                  <span className="text-xl font-bold text-[#FF9800]">
                    ₹{calculateTotalAmount().toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Based on {formData.numberOfTravelers} traveler(s)
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF9800] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#E68900] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#FF9800]"
            >
              {loading ? (
                <>
                  <Loader size={18} className="animate-spin" />
                  Processing Booking...
                </>
              ) : (
                <>
                  <MapPin size={18} />
                  Complete Booking
                </>
              )}
            </button>

            {/* Form Info */}
            <p className="text-xs text-center text-slate-500">
              * Required fields. Your information is secure and will only be used for booking purposes.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BookingForm;
