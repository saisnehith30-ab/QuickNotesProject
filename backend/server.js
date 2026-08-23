const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Notes file
const notesFile = path.join(__dirname, "notes.json");

// Make sure notes.json exists
if (!fs.existsSync(notesFile)) {
  fs.writeFileSync(notesFile, "[]");
}

// Read notes from file
function readNotes() {
  try {
    const data = fs.readFileSync(notesFile, "utf8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Save notes to file
function saveNotes(notes) {
  fs.writeFileSync(notesFile, JSON.stringify(notes, null, 2));
}

// Home route
app.get("/", (req, res) => {
  res.send("QuickNotes Backend Running Successfully!");
});

// GET all notes
app.get("/api/notes", (req, res) => {
  const notes = readNotes();
  res.json(notes);
});

// CREATE a note
app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required",
    });
  }

  const notes = readNotes();

  const newNote = {
    id: Date.now(),
    title,
    content,
  };

  notes.push(newNote);
  saveNotes(notes);

  res.status(201).json(newNote);
});

// UPDATE a note
app.put("/api/notes/:id", (req, res) => {
  const noteId = Number(req.params.id);
  const { title, content } = req.body;

  const notes = readNotes();

  const noteIndex = notes.findIndex((note) => note.id === noteId);

  if (noteIndex === -1) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  notes[noteIndex] = {
    ...notes[noteIndex],
    title: title ?? notes[noteIndex].title,
    content: content ?? notes[noteIndex].content,
  };

  saveNotes(notes);

  res.json(notes[noteIndex]);
});

// DELETE a note
app.delete("/api/notes/:id", (req, res) => {
  const noteId = Number(req.params.id);

  const notes = readNotes();

  const noteExists = notes.some((note) => note.id === noteId);

  if (!noteExists) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  const updatedNotes = notes.filter((note) => note.id !== noteId);

  saveNotes(updatedNotes);

  res.json({
    message: "Note deleted successfully",
  });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});