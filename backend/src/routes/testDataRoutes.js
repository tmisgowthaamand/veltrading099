import express from 'express';
import {
  getAllTestData,
  getTestDataById,
  createTestData,
  updateTestData,
  deleteTestData,
} from '../controllers/testDataController.js';

const router = express.Router();

// Route definitions
router.route('/')
  .get(getAllTestData)      // GET /api/testdata
  .post(createTestData);     // POST /api/testdata

router.route('/:id')
  .get(getTestDataById)      // GET /api/testdata/:id
  .put(updateTestData)       // PUT /api/testdata/:id
  .delete(deleteTestData);   // DELETE /api/testdata/:id

export default router;
