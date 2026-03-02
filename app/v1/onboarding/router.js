const express = require('express');
const controller = require('./controller');
const router=express.Router();

/**
 *@description login
 */

 router.post('/login',controller.login);

/**
 *@description signup
 */
    router.post('/signup',controller.signup);

module.exports=router;