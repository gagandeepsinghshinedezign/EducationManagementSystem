
/**
 * @description random string generator
 */

const { model } = require("mongoose");

function randomStringGenerator (length, isOtp = false) {
    const characters = isOtp ? '0123456789' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

module.exports = {  
    randomStringGenerator
}