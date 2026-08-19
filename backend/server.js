const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;
const FILE = "./notes.json";

// Read notes from notes.json
function readNotes() {
  try {
    const data = fs.readFileSync(FILE, "utf8");

    if (!data.trim()) {
      return [];
    }

    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Save notes to notes.json
function saveNotes(notes) {
  fs.writeFileSync(FILE, JSON.stringify(notes, null, 2));
}

// Test route
app.get("/", (req, res) => {
  res.send("Backend Running Successfully!");
});

// GET all notes
app.get("/api/notes", (req, res) => {
  const notes = readNotes();
  res.json(notes);
});

// POST a new note
app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required"
    });
  }

  const notes = readNotes();

  const newNote = {
    id: Date.now(),
    title: title,
    content: content
  };

  notes.push(newNote);
  saveNotes(notes);

  res.status(201).json(newNote);
});

// DELETE a note
app.delete("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  const notes = readNotes();

  const noteIndex = notes.findIndex(note => note.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({
      message: "Note not found"
    });
  }

  const deletedNote = notes.splice(noteIndex, 1);

  saveNotes(notes);

  res.json({
    message: "Note deleted successfully",
    note: deletedNote[0]
  });
});
// UPDATE a note
app.put("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, content } = req.body;

  const notes = readNotes();

  const noteIndex = notes.findIndex((note) => note.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  notes[noteIndex].title = title;
  notes[noteIndex].content = content;

  saveNotes(notes);

  res.json(notes[noteIndex]);
});
 // UPDATE a note
app.put("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, content } = req.body;

  const notes = readNotes();

  const noteIndex = notes.findIndex(
    (note) => note.id === id
  );

  if (noteIndex === -1) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  notes[noteIndex].title = title;
  notes[noteIndex].content = content;

  saveNotes(notes);

  res.json(notes[noteIndex]);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});