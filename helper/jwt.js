const jwt = require('jsonwebtoken');
const { JWT_SECRET_KEY } = require('../config');

function generateToken(payload) {
    let token = jwt.sign(JSON.stringify(payload), JWT_SECRET_KEY, { expiresIn: '1d' });
    return token;
}

function verifyToken(token) {
    try {
        let decoded= jwt.verify(token, JWT_SECRET_KEY);
        return {error:null,result:decoded};
    }
    catch (error) {
        console.log("Error in verifyToken", error);
        return {error:error.message};
    }   
}

module.exports = {
    generateToken,
    verifyToken
}