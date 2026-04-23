const Application = require('../models/Application');
const Job = require('../models/Job');
const pdf = require('pdf-parse');
const fs = require('fs');

const calculateATSScore = (resumeText, jobRequirements) => {
    const text = resumeText.toLowerCase();
    let score = 0;
    const matches = [];

    jobRequirements.forEach(req => {
        if (text.includes(req.toLowerCase())) {
            score += 1;
            matches.push(req);
        }
    });

    return Math.round((score / jobRequirements.length) * 100);
};

exports.applyToJob = async (req, res) => {
    try {
        const { jobId } = req.body;
        const job = await Job.findById(jobId);
        if (!job) return res.status(404).json({ message: 'Job not found' });

        const resumePath = req.file.path;
        const dataBuffer = fs.readFileSync(resumePath);
        const data = await pdf(dataBuffer);
        
        const atsScore = calculateATSScore(data.text, job.skills.concat(job.requirements));

        const application = await Application.create({
            job: jobId,
            candidate: req.user._id,
            resumeUrl: resumePath,
            atsScore
        });

        res.status(201).json(application);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getApplicationsByJob = async (req, res) => {
    try {
        const applications = await Application.find({ job: req.params.jobId })
            .populate('candidate', 'name email profile')
            .sort({ atsScore: -1 });
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getCandidateApplications = async (req, res) => {
    try {
        const applications = await Application.find({ candidate: req.user._id })
            .populate('job', 'title company location');
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateApplicationStatus = async (req, res) => {
    try {
        const { status, feedback } = req.body;
        const application = await Application.findById(req.params.id);
        if (!application) return res.status(404).json({ message: 'Application not found' });
        
        application.status = status || application.status;
        application.feedback = feedback || application.feedback;
        
        await application.save();
        res.json(application);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
