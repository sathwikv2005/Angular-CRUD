const User = require('../../schema/userSchema');

async function getUser(req, res) {
  try {
    const { id } = req.user;

    const user = await User.findById(id).select('-password');

    if (!user) return res.status(404).json({ message: 'User not found' });

    return res.status(200).json(user);
  } catch (err) {
    console.log('[api/user]', err);
    return res.status(500).json({ message: 'Internal server error.' });
  }
}

module.exports = getUser;
