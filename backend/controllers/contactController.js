import Contact from '../models/Contact.js';
import { asyncHandler, sendResponse, sendValidationError } from '../utils/helpers.js';

// GET all contacts
export const getAllContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find();

  if (!contacts || contacts.length === 0) {
    return sendResponse(res, 404, 'No contacts found');
  }

  sendResponse(res, 200, 'Contacts retrieved successfully', contacts);
});

// CREATE new contact
export const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  // Validation
  if (!name || !email || !phone || !subject || !message) {
    return sendValidationError(res, {
      message: 'Please provide all required fields (name, email, phone, subject, message)',
    });
  }

  // Create new contact
  const newContact = await Contact.create({
    name,
    email,
    phone,
    subject,
    message,
  });

  sendResponse(res, 201, 'Message sent successfully', newContact);
});

// DELETE contact
export const deleteContact = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const contact = await Contact.findByIdAndDelete(id);

  if (!contact) {
    return sendResponse(res, 404, 'Contact not found');
  }

  sendResponse(res, 200, 'Contact deleted successfully');
});
