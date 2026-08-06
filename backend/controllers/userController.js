import User from '../models/User.js';
import { asyncHandler, sendResponse, sendValidationError } from '../utils/helpers.js';
import bcryptjs from 'bcryptjs';

// GET all users
export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password');
  
  if (!users || users.length === 0) {
    return sendResponse(res, 404, 'No users found');
  }

  sendResponse(res, 200, 'Users retrieved successfully', users);
});

// GET user by ID
export const getUserById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const user = await User.findById(id).select('-password');

  if (!user) {
    return sendResponse(res, 404, 'User not found');
  }

  sendResponse(res, 200, 'User retrieved successfully', user);
});

// REGISTER user
export const registerUser = asyncHandler(async (req, res) => {
  const { fullName, email, password, phone } = req.body;

  // Validation
  if (!fullName || !email || !password || !phone) {
    return sendValidationError(res, {
      message: 'Please provide all required fields (fullName, email, password, phone)',
    });
  }

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return sendResponse(res, 409, 'User with this email already exists');
  }

  // Hash password
  const salt = await bcryptjs.genSalt(10);
  const hashedPassword = await bcryptjs.hash(password, salt);

  // Create new user
  const newUser = await User.create({
    fullName,
    email,
    password: hashedPassword,
    phone,
  });

  // Return user without password
  const userResponse = await User.findById(newUser._id).select('-password');

  sendResponse(res, 201, 'User registered successfully', userResponse);
});

// LOGIN user
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    return sendValidationError(res, {
      message: 'Please provide email and password',
    });
  }

  // Find user and include password field
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    return sendResponse(res, 401, 'Invalid email or password');
  }

  // Compare password
  const isPasswordMatch = await bcryptjs.compare(password, user.password);

  if (!isPasswordMatch) {
    return sendResponse(res, 401, 'Invalid email or password');
  }

  // Return user without password
  const userResponse = await User.findById(user._id).select('-password');

  sendResponse(res, 200, 'Login successful', userResponse);
});

// UPDATE user
export const updateUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { fullName, phone, profileImage } = req.body;

  // Validation
  if (!fullName && !phone && !profileImage) {
    return sendValidationError(res, {
      message: 'Please provide at least one field to update',
    });
  }

  // Update user
  const updatedUser = await User.findByIdAndUpdate(
    id,
    {
      ...(fullName && { fullName }),
      ...(phone && { phone }),
      ...(profileImage && { profileImage }),
    },
    { new: true, runValidators: true }
  ).select('-password');

  if (!updatedUser) {
    return sendResponse(res, 404, 'User not found');
  }

  sendResponse(res, 200, 'User updated successfully', updatedUser);
});

// DELETE user
export const deleteUser = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const deletedUser = await User.findByIdAndDelete(id);

  if (!deletedUser) {
    return sendResponse(res, 404, 'User not found');
  }

  sendResponse(res, 200, 'User deleted successfully');
});
