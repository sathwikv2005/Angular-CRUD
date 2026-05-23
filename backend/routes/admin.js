const express = require('express');
const { deleteUser } = require('../controllers/admin');
const loginValidation = require('../validators/auth');
const validate = require('../middleware/validate');
const adminRouter = express.Router();

adminRouter.post('/user', deleteUser);

module.exports = adminRouter;
