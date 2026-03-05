const { body, validationResult } = require('express-validator');

function validator(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) { }
    return res.status(400).json({ error: errors.error })
}


module.exports = {
    /**
     * @description loginvalidations
     */

    login: [
        body('email')
            .isEmail()
            .withMessage('Please enter a valid email address'),

        body('password')
            .not()
            .isEmpty()
            .withMessage('Password is required')
            .islength({ min: 6 })
            .withMessage('Password must be at least 6 characters long'),

        validator

    ],

    /**
     * @description signup validations
     */

    signup: [
        body('email')
            .trim()
            .not()
            .isEmpty()
            .withMessage('Email is required')
            .isEmail()
            .withMessage('Please enter a valid email address'),

        body('password')
            .not()
            .isEmpty()
            .withMessage('Password is required')
            .matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/)
            .withMessage('Password must be at least 6 characters long and contain at least one letter and one number')
            .isLength({ min: 6 })
            .withMessage('Password must be at least 6 characters long'),

        body('firstName')
            .not()
            .isEmpty()
            .withMessage('First name is required')
            .isAlpha()
            .withMessage('First name must contain only letters'),

        body('lastName')
            .optional()
            .isAlpha()
            .withMessage('Last name must contain only letters'),

            validator
    ],

    /**
     * @description forgot password validations
     */

    forgetPassword:[
        body('email')
            .trim()
            .not().isEmpty()
            .withMessage('Email is required')
            .isEmail()
            .withMessage('Please enter a valid email address'),
    ]
}