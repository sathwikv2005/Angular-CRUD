const User = require('../schema/userSchema');

async function deleteUser(req, res) {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({
        message: 'User not found.',
      });
    }

    return res.status(200).json({
      message: 'User deleted successfully.',
    });
  } catch (err) {
    console.error('[deleteUser]', err);

    return res.status(500).json({
      message: 'Internal server error.',
    });
  }
}

module.exports = {
  deleteUser,
};
