const express = require('express')
const { loginUser, createUser, logoutUser } = require('../controllers/user')
const loginValidation = require('../validators/auth')
const validate = require('../middleware/validate')
const userRouter = express.Router()

userRouter.post('/login', loginValidation, validate, loginUser)

userRouter.post('/create', loginValidation, validate, createUser)

userRouter.get('/logout', logoutUser)

module.exports = userRouter
