import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from './mode.js';



// Handle user registration
export const registerUser = async (req, res) => {
    try {
        const { name, email, password, age,school } = req.body;

        if (!name || !email || !password ||  !age || !school ) {
            return res.status(400).json({ success: false, message: 'Please provide all required fields.' });
        }

        
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(409).json({ success: false, message: 'Email already exists.' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            age,
            school
        });

        return res.status(201).json({
            success: true,
            message: 'User registered successfully.',
            data: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                age: newUser.age,
                school:newUser.school

            }
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
    }
};

// Handle user login
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide email and password.' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid email or password.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid email or password.' });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
 
        return res.status(200).json({
            success: true,
            message: 'Login successful.',
            token,
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                profilePicture: user.profilePicture || ''
            }
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
    }
};



// Handle user logout
export const logoutUser = (req, res) => {
    return res.status(200).json({ success: true, message: 'Logged out successfully.' });
};