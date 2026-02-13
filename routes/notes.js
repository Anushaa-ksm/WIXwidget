const express = require("express");
const router = express.Router();
const Note = require("../models/Note");
const auth = require("../middleware/auth");

const today = () => new Date().toISOString().split("T")[0];

// ➕ Create note
router.post("/", auth, async (req, res) => {
  const note = new Note({
    userId: req.user.id,
    content: req.body.content,
    date: today()
  });

  await note.save();
  res.json(note);
});

// 📅 Get today's notes (widget)
router.get("/today", auth, async (req, res) => {
  const notes = await Note.find({
    userId: req.user.id,
    date: today()
  }).sort({ createdAt: -1 });

  res.json(notes);
});

// 📜 Get all notes (profile page)
router.get("/", auth, async (req, res) => {
  const notes = await Note.find({
    userId: req.user.id
  }).sort({ date: -1 });

  res.json(notes);
});

module.exports = router;
