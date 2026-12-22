import User from '../models/User.js';

// @desc    Get all users
// @route   GET /api/users
// @access  Public
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching users',
      error: error.message,
    });
  }
};

// @desc    Get single user by ID
// @route   GET /api/users/:id
// @access  Public
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user',
      error: error.message,
    });
  }
};

// @desc    Create new user
// @route   POST /api/users
// @access  Public
export const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating user',
      error: error.message,
    });
  }
};

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Public
export const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating user',
      error: error.message,
    });
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Public
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting user',
      error: error.message,
    });
  }
};

// @desc    Get users by payment method
// @route   GET /api/users/payment/:method
// @access  Public
export const getUsersByPaymentMethod = async (req, res) => {
  try {
    const { method } = req.params;
    
    // Validate payment method
    if (!['cash', 'card', 'upi'].includes(method.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment method. Use: cash, card, or upi',
      });
    }

    const users = await User.find({ paymentMethod: method.toLowerCase() });
    
    res.status(200).json({
      success: true,
      count: users.length,
      paymentMethod: method.toLowerCase(),
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching users by payment method',
      error: error.message,
    });
  }
};

// @desc    Get users by pincode
// @route   GET /api/users/pincode/:pincode
// @access  Public
export const getUsersByPincode = async (req, res) => {
  try {
    const { pincode } = req.params;
    
    const users = await User.find({ pincode });
    
    res.status(200).json({
      success: true,
      count: users.length,
      pincode,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching users by pincode',
      error: error.message,
    });
  }
};

// @desc    Get users by payment status
// @route   GET /api/users/status/:status
// @access  Public
export const getUsersByPaymentStatus = async (req, res) => {
  try {
    const status = req.params.status.toLowerCase();

    if (!['pending', 'paid'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment status. Use: pending or paid',
      });
    }

    const users = await User.find({ paymentStatus: status }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      paymentStatus: status,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching users by payment status',
      error: error.message,
    });
  }
};
