const Note = require('../../schema/noteSchema');
const User = require('../../schema/userSchema');

async function getUsers(req, res) {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const [users, totalUsers] = await Promise.all([
      User.find().select('-password').skip(skip).limit(limit),
      User.countDocuments(),
    ]);

    const totalPages = Math.ceil(totalUsers / limit);

    return res.status(200).json({
      users,

      pagination: {
        page,
        limit,
        total: totalUsers,
        totalPages,
        hasMore: page < totalPages,
      },
    });
  } catch (err) {
    console.log('[api/admin/users]', err);

    return res.status(500).json({
      message: 'internal server error.',
    });
  }
}

async function getNotes(req, res) {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const [notes, totalNotes] = await Promise.all([
      Note.find().populate('user_id', 'email').sort({ createdAt: -1 }).skip(skip).limit(limit),

      Note.countDocuments(),
    ]);

    const totalPages = Math.ceil(totalNotes / limit);

    return res.status(200).json({
      notes,

      pagination: {
        page,
        limit,
        total: totalNotes,
        totalPages,
        hasMore: page < totalPages,
      },
    });
  } catch (err) {
    console.log('[api/admin/notes]', err);

    return res.status(500).json({
      message: 'internal server error.',
    });
  }
}

async function deleteNote(req, res) {
  try {
    const { id: _id } = req.params;

    const note = await Note.findOneAndDelete({ _id });

    if (!note) {
      return res.status(404).json({
        message: 'Note not found.',
      });
    }

    return res.status(200).json({
      message: 'Note deleted successfully.',
    });
  } catch (err) {
    console.log('[DELETE api/admin/note]', err);

    return res.status(500).json({
      message: 'internal server error.',
    });
  }
}

module.exports = {
  getUsers,
  getNotes,
  deleteNote,
};
