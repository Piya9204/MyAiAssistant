const User = require("../models/User");

exports.createUser = async (req, res) => {
    try {
        const { name, email } = req.body;

        const newUser = new User({ name, email });
        await newUser.save();

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: newUser
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// Get user profile (protected route)
exports.getProfile = async (req, res) => {
    try {
        // User is attached to req by authMiddleware
        const user = await User.findById(req.user.id).select('-password');
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                dailyRoutine: user.dailyRoutine || []
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Update user profile (protected route)
exports.updateProfile = async (req, res) => {
    try {
        const { name, dailyRoutine } = req.body;
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (name) user.name = name;
        if (dailyRoutine !== undefined) user.dailyRoutine = dailyRoutine;

        await user.save();

        res.json({
            success: true,
            message: 'Profile updated successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                dailyRoutine: user.dailyRoutine
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};