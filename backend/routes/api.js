const express = require('express');
const getUser = require('../controllers/api/user');
const { getNotes, createNote, deleteNote, updateNote } = require('../controllers/api/notes');
const adminRouter = require('./api/admin');
const { default: hasRoles } = require('../middleware/hasRoles');
const apiRouter = express.Router();

apiRouter.get('/user', getUser);

apiRouter.get('/notes', getNotes);
apiRouter.post('/notes', createNote);
apiRouter.put('/notes/:id', updateNote);
apiRouter.delete('/notes/:id', deleteNote);

apiRouter.use('/admin', hasRoles('ADMIN'), adminRouter);

module.exports = apiRouter;
