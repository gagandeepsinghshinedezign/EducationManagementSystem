var express = require('express');
var router = express.Router();

const onboardingR=require('../app/v1/onboarding/router');

/* GET home page. */
router.use('/onboarding',onboardingR) 

module.exports = router;
