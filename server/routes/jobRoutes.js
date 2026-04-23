const express = require('express');
const { createJob, getJobs, getRecruiterJobs, getJobById, updateJob, deleteJob } = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
    .get(getJobs)
    .post(protect, authorize('recruiter', 'admin'), createJob);

router.get('/recruiter', protect, authorize('recruiter', 'admin'), getRecruiterJobs);

router.route('/:id')
    .get(getJobById)
    .put(protect, authorize('recruiter', 'admin'), updateJob)
    .delete(protect, authorize('recruiter', 'admin'), deleteJob);

module.exports = router;
