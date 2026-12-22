import express from 'express';
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getUsersByPaymentMethod,
  getUsersByPincode,
  getUsersByPaymentStatus,
} from '../controllers/userController.js';

const router = express.Router();

// Main routes
router.route('/')
  .get(getAllUsers)        // GET /api/users
  .post(createUser);       // POST /api/users

// Filter routes (must come before /:id to avoid conflicts)
router.get('/payment/:method', getUsersByPaymentMethod);  // GET /api/users/payment/:method
router.get('/status/:status', getUsersByPaymentStatus);   // GET /api/users/status/:status
router.get('/pincode/:pincode', getUsersByPincode);       // GET /api/users/pincode/:pincode

// Single user routes
router.route('/:id')
  .get(getUserById)        // GET /api/users/:id
  .put(updateUser)         // PUT /api/users/:id
  .delete(deleteUser);     // DELETE /api/users/:id

export default router;
