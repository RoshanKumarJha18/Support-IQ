const jwt = require("jsonwebtoken");
const config = require("../config/config");


const generateAccessToken = (user) => {
  
    const token = jwt.sign({
        
        user
    }, config.JWT_ACCESS_SECRET, { expiresIn: '15m' });
    return token;
}

const generateRefreshToken = (user) => {
    const token = jwt.sign({
        user
    }, config.JWT_REFRESH_SECRET, { expiresIn: '1d' });
    return token;
}

const verifyAccessToken = (token) => {
    try {
        const decoded = jwt.verify(token, config.JWT_ACCESS_SECRET);
        return decoded;
    } catch (error) {
        throw new Error("Invalid access token");
    }
}

const verifyRefreshToken = (token) => {
    try {
        const decoded = jwt.verify(token, config.JWT_REFRESH_SECRET);
        return decoded;
    } catch (error) {
        throw new Error("Invalid refresh token");
    }
}

const utils = {
    generateAccessToken,
    generateRefreshToken,
    verifyAccessToken,
    verifyRefreshToken
}

module.exports = utils;