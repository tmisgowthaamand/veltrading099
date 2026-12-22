import TestData from '../models/TestData.js';

// @desc    Get all test data
// @route   GET /api/testdata
// @access  Public
export const getAllTestData = async (req, res) => {
  try {
    const testData = await TestData.find({}).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: testData.length,
      data: testData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching test data',
      error: error.message,
    });
  }
};

// @desc    Get single test data by ID
// @route   GET /api/testdata/:id
// @access  Public
export const getTestDataById = async (req, res) => {
  try {
    const testData = await TestData.findById(req.params.id);

    if (!testData) {
      return res.status(404).json({
        success: false,
        message: 'Test data not found',
      });
    }

    res.status(200).json({
      success: true,
      data: testData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching test data',
      error: error.message,
    });
  }
};

// @desc    Create new test data
// @route   POST /api/testdata
// @access  Public
export const createTestData = async (req, res) => {
  try {
    const testData = await TestData.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Test data created successfully',
      data: testData,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating test data',
      error: error.message,
    });
  }
};

// @desc    Update test data
// @route   PUT /api/testdata/:id
// @access  Public
export const updateTestData = async (req, res) => {
  try {
    const testData = await TestData.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true, // Return updated document
        runValidators: true, // Run schema validators
      }
    );

    if (!testData) {
      return res.status(404).json({
        success: false,
        message: 'Test data not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Test data updated successfully',
      data: testData,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating test data',
      error: error.message,
    });
  }
};

// @desc    Delete test data
// @route   DELETE /api/testdata/:id
// @access  Public
export const deleteTestData = async (req, res) => {
  try {
    const testData = await TestData.findByIdAndDelete(req.params.id);

    if (!testData) {
      return res.status(404).json({
        success: false,
        message: 'Test data not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Test data deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting test data',
      error: error.message,
    });
  }
};
