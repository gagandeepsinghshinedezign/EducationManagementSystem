const jwt = require('jsonwebtoken');
const config = require('../config');

async function generateToken(payload) {
    let token = jwt.sign(JSON.stringify(payload), config.env.JWT_SECRET_KEY);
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