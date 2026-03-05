const express = require('express');
const controller = require('./controller');
const router=express.Router();
const validator = require('./validator');

/**
 *@description login
 */

 router.post('/login',validator.login,controller.login);

/**
 *@description signup
 */
    router.post('/signup',controller.signup);

    /**
     * @description verify otp
     */

    router.post('/verify-email-otp', controller.verifyEmailOtp);

module.exports=router;