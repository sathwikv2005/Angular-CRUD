const Note = require('../../schema/noteSchema');

async function getNotes(req, res) {
  try {
    const { id } = req.user;

    const notes = await Note.find({ user_id: id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({ notes });
  } catch (err) {
    console.error('[api/getnotes]', err);

    return res.status(500).json({
      message: 'Internal server error.',
    });
  }
}

async function createNote(req, res) {
  try {
    const { title, description } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({
        message: 'title is required.',
      });
    }

    const { id } = req.user;

    const note = await Note.create({
      title,
      description,
      user_id: id,
    });

    return res.status(201).json({ note });
  } catch (err) {
    console.error('[api/createnotes]', err);

    return res.status(500).json({
      message: 'Internal server error.',
    });
  }
}

async function updateNote(req, res) {
  try {
    const { title, description } = req.body;
    const { id: _id } = req.params;
    const { id } = req.user;

    if (!title?.trim()) {
      return res.status(400).json({
        message: 'title is required.',
      });
    }

    const note = await Note.findOneAndUpdate(
      {
        _id,
        user_id: id,
      },
      {
        title: title.trim(),
        description,
      },
      {
        new: true,
      },
    );

    if (!note) {
      return res.status(404).json({
        message: 'Note not found.',
      });
    }

    return res.status(200).json({ note });
  } catch (err) {
    console.error('[api/updatenotes]', err);

    return res.status(500).json({
      message: 'Internal server error.',
    });
  }
}

async function deleteNote(req, res) {
  try {
    const { id: _id } = req.params;
    const { id } = req.user;

    const note = await Note.findOneAndDelete({
      _id,
      user_id: id,
    });

    if (!note) {
      return res.status(404).json({
        message: 'Note not found.',
      });
    }

    return res.status(200).json({
      message: 'Note deleted successfully.',
    });
  } catch (err) {
    console.error('[api/deletenotes]', err);

    return res.status(500).json({
      message: 'Internal server error.',
    });
  }
}

module.exports = {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
};
