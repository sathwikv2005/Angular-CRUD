const { body } = require('express-validator')

const loginValidation = [
	body('email')
		.trim()
		.notEmpty()
		.withMessage('Email is required')
		.isEmail()
		.withMessage('Invalid email')
		.normalizeEmail(),

	body('password')
		.trim()
		.notEmpty()
		.withMessage('Password is required')
		.isLength({ min: 6 })
		.withMessage('Password must be at least 6 characters'),
]

module.exports = loginValidation
