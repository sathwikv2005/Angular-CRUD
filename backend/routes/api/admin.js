const express = require('express');
const { getUsers, deleteNote, getNotes } = require('../../controllers/api/admin');
const adminRouter = express.Router();

adminRouter.get('/users', getUsers);
adminRouter.get('/notes', getNotes);
adminRouter.delete('/notes/:id', deleteNote);

module.exports = adminRouter;
