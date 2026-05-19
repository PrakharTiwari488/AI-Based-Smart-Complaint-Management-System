const express = require('express');
const router = express.Router();
const { getComplaints, createComplaint, updateComplaint, deleteComplaint } = require('../controllers/complaintController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getComplaints).post(protect, createComplaint);
router.route('/search').get(getComplaints);
router.route('/:id').put(protect, updateComplaint).delete(protect, deleteComplaint);

module.exports = router;
