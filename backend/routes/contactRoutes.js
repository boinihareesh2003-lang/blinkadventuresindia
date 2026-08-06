import express from 'express';
import {
  getAllContacts,
  createContact,
  deleteContact,
} from '../controllers/contactController.js';

const router = express.Router();

// Public routes
router.post('/', createContact);

// Protected routes (will need authentication middleware)
router.get('/', getAllContacts);
router.delete('/:id', deleteContact);

export default router;
