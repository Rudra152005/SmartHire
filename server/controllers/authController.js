const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.register = async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
        console.log("--- START REGISTRATION ---");
        console.log("Payload:", { name, email, role });

        if (!process.env.JWT_SECRET) {
            console.error("CRITICAL ERROR: JWT_SECRET is not defined in environment variables!");
            return res.status(500).json({ message: "Server configuration error: Missing Secret" });
        }

        const normalizedEmail = email.toLowerCase();
        console.log("Checking if user exists...");
        const userExists = await User.findOne({ email: normalizedEmail });
        
        if (userExists) {
            console.log("User already exists.");
            return res.status(400).json({ message: 'User already exists' });
        }

        console.log("Attempting to create user...");
        const user = await User.create({ 
            name, 
            email: normalizedEmail, 
            password, 
            role 
        });
        
        console.log("User created in DB. Generating token...");
        const token = generateToken(user._id);
        
        console.log("Registration successful!");
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token
        });
    } catch (error) {
        console.error("--- REGISTRATION FAILED ---");
        console.error("Error Name:", error.name);
        console.error("Error Message:", error.message);
        console.error("Error Stack:", error.stack);
        
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email already in use' });
        }
        res.status(500).json({ message: "Registration Error: " + error.message });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user && (await user.comparePassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMe = async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            profile: user.profile
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};
