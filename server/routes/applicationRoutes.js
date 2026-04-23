const express = require('express');
const { applyToJob, getApplicationsByJob, getCandidateApplications, updateApplicationStatus } = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/authMiddleware');
const multer = require('multer');
const path = require('path');

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, `${req.user._id}-${Date.now()}${path.extname(file.originalname)}`);
    }
});

const upload = multer({ storage });

router.post('/apply', protect, authorize('candidate'), upload.single('resume'), applyToJob);
router.get('/job/:jobId', protect, authorize('recruiter', 'admin'), getApplicationsByJob);
router.get('/my-applications', protect, authorize('candidate'), getCandidateApplications);
router.put('/:id/status', protect, authorize('recruiter', 'admin'), updateApplicationStatus);

module.exports = router;
