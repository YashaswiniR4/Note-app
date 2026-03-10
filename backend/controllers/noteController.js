const { Op, Sequelize } = require('sequelize');
const Note = require('../models/Note');

// @desc    Get all notes
// @route   GET /api/notes
// @access  Private
const getNotes = async (req, res) => {
    try {
        const { search, tag, page = 1, limit = 10, isArchived = false } = req.query;

        const where = { userId: req.user.id };

        // Filtering by archived status
        where.isArchived = isArchived === 'true';

        // Search in title and content
        if (search) {
            where[Op.or] = [
                { title: { [Op.like]: `%${search}%` } },
                { content: { [Op.like]: `%${search}%` } }
            ];
        }

        // Filter by tags
        if (tag) {
            where[Op.and] = [
                Sequelize.literal(`JSON_CONTAINS(tags, '"${tag}"')`)
            ];
        }

        const { count, rows: notes } = await Note.findAndCountAll({
            where,
            order: [
                ['isPinned', 'DESC'],
                ['updatedAt', 'DESC']
            ],
            limit: parseInt(limit),
            offset: (parseInt(page) - 1) * parseInt(limit)
        });

        res.json({
            notes,
            totalPages: Math.ceil(count / limit),
            currentPage: Number(page)
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a note
// @route   POST /api/notes
// @access  Private
const createNote = async (req, res) => {
    const { title, content, tags, isPinned, color } = req.body;

    if (!title || !content) {
        return res.status(400).json({ message: 'Please add title and content' });
    }

    try {
        const note = await Note.create({
            title,
            content,
            tags: tags || [],
            isPinned: isPinned || false,
            color: color || 'white',
            userId: req.user.id
        });

        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = async (req, res) => {
    try {
        const note = await Note.findByPk(req.params.id);

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        // Check for user
        if (note.userId !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await note.update(req.body);

        res.json(note);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = async (req, res) => {
    try {
        const note = await Note.findByPk(req.params.id);

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        // Check for user
        if (note.userId !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await note.destroy();

        res.json({ id: req.params.id, message: 'Note removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Archive/Unarchive a note
// @route   PUT /api/notes/archive/:id
// @access  Private
const archiveNote = async (req, res) => {
    try {
        const note = await Note.findByPk(req.params.id);

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        if (note.userId !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        note.isArchived = !note.isArchived;
        if (note.isArchived) note.isPinned = false; // Unpin if archived

        await note.save();
        res.json(note);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Pin/Unpin a note
// @route   PUT /api/notes/pin/:id
// @access  Private
const pinNote = async (req, res) => {
    try {
        const note = await Note.findByPk(req.params.id);

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        if (note.userId !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        note.isPinned = !note.isPinned;
        await note.save();
        res.json(note);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all unique tags
// @route   GET /api/notes/tags
// @access  Private
const getTags = async (req, res) => {
    try {
        const notes = await Note.findAll({
            where: { userId: req.user.id },
            attributes: ['tags']
        });

        const tags = [...new Set(notes.flatMap(note => note.tags || []))];
        res.json(tags);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getNotes,
    createNote,
    updateNote,
    deleteNote,
    archiveNote,
    pinNote,
    getTags
};

