const { generateToken } = require('../utils/jwt');
const { comparePassword, hashPassword } = require('../utils/password');

const User = require('../schema/userSchema');

async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');

    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const validPassword = await comparePassword(password, user.password);

    if (!validPassword) return res.status(401).json({ message: 'Invalid credentials' });

    const token = generateToken({ role: user.role, id: user._id, name: user.name });

    setAuthCookie(res, token);

    return res.status(200).json({
      user: {
        role: user.role,
        email: user.email,
      },
    });
  } catch (err) {
    console.error('[loginUser]', err);
    return res.status(500).json({ message: 'Internal server error.' });
  }
}

async function createUser(req, res) {
  try {
    const { name, email, password, role, nologin } = req.body;

    const checkuser = await User.findOne({ email });
    if (checkuser) return res.status(409).json({ message: 'Email already in use' });

    const hash = await hashPassword(password);

    const user = new User({
      name,
      email,
      role,
      password: hash,
    });

    await user.save();
    if (!nologin) {
      const token = generateToken({ role: user.role, id: user._id, name });

      setAuthCookie(res, token);
    }

    return res.status(201).json({
      user: {
        role: user.role,
        email: user.email,
      },
    });
  } catch (err) {
    console.error('[createUser]', err);
    return res.status(500).json({ message: 'Internal server error.' });
  }
}

function logoutUser(req, res) {
  try {
    res.clearCookie('token');

    return res.status(200).json({
      message: 'Logged out successfully',
    });
  } catch (err) {
    console.error('[logout]', err);
    return res.status(500).json({ message: 'Internal server error.' });
  }
}

function setAuthCookie(res, token) {
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 1000 * 60 * 60 * 24,
  });
}

module.exports = {
  loginUser,
  createUser,
  logoutUser,
};
