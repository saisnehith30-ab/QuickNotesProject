const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary notes storage
let notes = [];

// Test route
app.get("/", (req, res) => {
  res.send("QuickNotes Backend Running Successfully!");
});

// GET all notes
app.get("/api/notes", (req, res) => {
  res.json(notes);
});

// ADD a note
app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required",
    });
  }

  const newNote = {
    id: Date.now().toString(),
    title: title.trim(),
    content: content.trim(),
  };

  notes.push(newNote);

  res.status(201).json(newNote);
});

// EDIT a note
app.put("/api/notes/:id", (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  const noteIndex = notes.findIndex((note) => note.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required",
    });
  }

  notes[noteIndex] = {
    ...notes[noteIndex],
    title: title.trim(),
    content: content.trim(),
  };

  res.json(notes[noteIndex]);
});

// DELETE a note
app.delete("/api/notes/:id", (req, res) => {
  const { id } = req.params;

  const noteExists = notes.some((note) => note.id === id);

  if (!noteExists) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  notes = notes.filter((note) => note.id !== id);

  res.json({
    message: "Note deleted successfully",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});