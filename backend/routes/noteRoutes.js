const express = require('express');
const router = express.Router();
const {
    getNotes,
    createNote,
    updateNote,
    deleteNote,
    archiveNote,
    pinNote,
    getTags
} = require('../controllers/noteController');
const { protect } = require('../middleware/authMiddleware');

router.get('/tags', protect, getTags);
router.route('/')

    .get(protect, getNotes)
    .post(protect, createNote);

router.route('/:id')
    .put(protect, updateNote)
    .delete(protect, deleteNote);

router.put('/archive/:id', protect, archiveNote);
router.put('/pin/:id', protect, pinNote);

module.exports = router;
