const express = require('express');
const router = express.Router();
const AuthController = require('../controller/auth.controller');


/**
 * @route POST /auth/register
 * @desc Register a new user
 * @access Public
 */

router.post('/register', AuthController.registerController);

/**
 * @route POST /auth/login
 * @desc Login a user
 * @access Public
 */
router.post('/login', AuthController.loginController);

// /**
//  * @route POST /auth/refresh-token
//  * @desc Refresh access token using refresh token
//  * @access Public
//  */
// router.post('/refresh-token', AuthController.refreshTokenController);

/**
 * @route GET /auth/getMe
 * @desc Get the authenticated user's information
 * @access Private
 */
router.get('/getMe', AuthController.getMeController);

module.exports = router;