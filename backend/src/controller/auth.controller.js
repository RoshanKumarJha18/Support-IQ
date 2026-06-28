const userModel = require('../models/user.model');
const bcrypt = require('bcrypt');
const utils = require('../utils/utils');



const registerController  = async (req, res) => {
    try{
        const { username, email, password } = req.body;


    //validating email format using regex
    const validEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check if all fields are provided
    if (!username || !email || !password) {
    return res.status(400).json({
        message: "All fields are required"
    });
}
    // Validate email format
    if (!validEmailRegex.test(email)) {
        return res.status(400).json({ message: 'Invalid email format' });
    }

    // Check if user already exists
    const exsistingUser = await userModel.findOne({
        $or: [{ email }, { username }]
    });

    // If user exists, return an error response
    if (exsistingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
        username,
        email,
        password: hashedPassword
    });

    const accessToken = utils.generateAccessToken(newUser._id);
    const refreshToken = utils.generateRefreshToken(newUser._id);

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production', // Set to true in production
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    });
    

    

    return res.status(201).json({ message: 'User created successfully', accessToken:accessToken, user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        timestamp: newUser.createdAt
    } })
    }catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal server error' });
    }
}

const loginController = async (req, res) => {
   try{
     const { email, password } = req.body;

    // Check if all fields are provided
    if (!email || !password) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    // Find the user by email
    const user = await userModel.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Verify the password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate tokens
    const accessToken = utils.generateAccessToken(user._id);
    const refreshToken = utils.generateRefreshToken(user._id);

    // Set refresh token as HTTP-only cookie
    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    });

    // Return the access token and user information
    return res.status(200).json({
        message: 'Login successful',
        accessToken: accessToken,
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            timestamp: user.createdAt
        }
    });
   }catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
   }
}

const getMeController = async (req, res) => {
    try{
        const token = req.headers.authorization?.split(' ')[1]; // Assuming the token is sent in the Authorization header

        if (!token) {
            return res.status(401).json({ message: 'Access token is required' });
        }

    // Implement the logic to verify the token and fetch user information
    const user = await utils.verifyAccessToken(token);
    
    

    const userInfo = await userModel.findById(user.user).select('-password'); // Exclude password from the response

    if (!userInfo) {
        return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json({
        message: 'User information retrieved successfully',
        user: userInfo
    });
    }catch (error) {
        console.error(error);
        return res.status(401).json({ message: 'Internal server error' });
    }
    
}

const AuthController = {
    registerController,
    loginController,
    getMeController
}

module.exports = AuthController;