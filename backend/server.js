require('dotenv').config({ path: '../.env' });
const path = require('path');
const express = require('express');
const mongo = require('./config/mongo');
const { authMiddleWare } = require('./middleware/auth');
const userRouter = require('./routes/user');
const { default: hasRoles } = require('./middleware/hasRoles');
const adminRouter = require('./routes/admin');
const { createAdmin } = require('./controllers/admin');
const apiRouter = require('./routes/api');
const cookieParser = require('cookie-parser');
const delayMiddleware = require('./middleware/delay');
const app = express();

const port = process.env.PORT || 9000;

app.use(express.json());
app.use(cookieParser());

//delay via query parameters
app.use(delayMiddleware);

app.use('/user', userRouter);

//Authenticated routes
//admin routes
app.use('/admin', authMiddleWare, hasRoles('ADMIN'), adminRouter);

//api routes
app.use('/api', authMiddleWare, apiRouter);

// serve angular app
const angularPath = path.join(__dirname, '../dist/angular-crud/browser');

app.use(express.static(angularPath));

// Angular routing support
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(angularPath, 'index.html'));
});

const startServer = async () => {
  try {
    await mongo();

    app.listen(port, () => {
      console.log(`Server running at http://127.0.0.1:${port}`);
    });
  } catch (err) {
    console.error(err);
  }
};

startServer();
