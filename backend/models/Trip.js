import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a trip title'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      required: true,
    },
    location: {
      type: String,
      required: [true, 'Please provide a location'],
      trim: true,
    },
    state: {
      type: String,
      required: [true, 'Please provide a state'],
      trim: true,
    },
    duration: {
      type: Number,
      required: [true, 'Please provide trip duration in days'],
      min: [1, 'Duration must be at least 1 day'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide the trip price'],
      min: [0, 'Price cannot be negative'],
    },
    discountPrice: {
      type: Number,
      min: [0, 'Discount price cannot be negative'],
      validate: {
        validator: function (value) {
          return value < this.price;
        },
        message: 'Discount price must be less than the regular price',
      },
    },
    tripType: {
      type: String,
      enum: ['adventure', 'beach', 'mountain', 'cultural', 'wellness', 'wildlife'],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'moderate', 'challenging'],
      default: 'moderate',
    },
    maxPeople: {
      type: Number,
      required: [true, 'Please provide maximum people allowed'],
      min: [1, 'Minimum people should be 1'],
    },
    startDates: [
      {
        type: Date,
        required: true,
      },
    ],
    itinerary: [
      {
        day: {
          type: Number,
          required: true,
        },
        title: {
          type: String,
          required: true,
        },
        description: {
          type: String,
          required: true,
        },
        location: String,
        activities: [String],
      },
    ],
    inclusions: [
      {
        type: String,
      },
    ],
    exclusions: [
      {
        type: String,
      },
    ],
    galleryImages: [
      {
        type: String,
      },
    ],
    featuredImage: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      min: [0, 'Rating cannot be less than 0'],
      max: [5, 'Rating cannot be more than 5'],
      default: 4.5,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
    overview: {
      type: String,
      required: [true, 'Please provide trip overview'],
      minlength: [20, 'Overview must be at least 20 characters'],
    },
    cancellationPolicy: {
      type: String,
      default: 'Free cancellation up to 7 days before departure',
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'discontinued'],
      default: 'active',
    },
  },
  { timestamps: true }
);

const Trip = mongoose.model('Trip', tripSchema);

export default Trip;
