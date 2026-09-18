const express = require("express");
const cors = require("cors");
const fs = require("fs").promises;
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;
const NOTES_FILE_PATH = path.join(__dirname, "notes.json");

app.use(cors());
app.use(express.json());

// Helper to read notes
async function readNotes() {
  try {
    const data = await fs.readFile(NOTES_FILE_PATH, "utf8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

// Helper to write notes
async function writeNotes(notes) {
  await fs.writeFile(NOTES_FILE_PATH, JSON.stringify(notes, null, 2), "utf8");
}

app.get("/", (req, res) => {
  res.json({ success: true, message: "QuickNotes Backend Running Successfully!" });
});

// GET NOTES
app.get("/api/notes", async (req, res) => {
  try {
    const notes = await readNotes();
    // sort by id descending (assuming id is timestamp)
    notes.sort((a, b) => (Number(b._id || b.id || 0) - Number(a._id || a.id || 0)));
    res.json(notes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to get notes" });
  }
});

// ADD NOTE
app.post("/api/notes", async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }
    
    const notes = await readNotes();
    const newNote = {
      _id: Date.now().toString(),
      title: String(title).trim(),
      content: String(content).trim(),
      createdAt: new Date().toISOString()
    };
    
    notes.push(newNote);
    await writeNotes(notes);
    
    res.status(201).json(newNote);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to add note" });
  }
});

// EDIT NOTE
app.put("/api/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const notes = await readNotes();
    const noteIndex = notes.findIndex(n => String(n.id) === id || String(n._id) === id);
    
    if (noteIndex === -1) {
      return res.status(404).json({ message: "Note not found" });
    }
    
    notes[noteIndex].title = String(title).trim();
    notes[noteIndex].content = String(content).trim();
    notes[noteIndex].updatedAt = new Date().toISOString();
    
    await writeNotes(notes);
    res.json(notes[noteIndex]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to edit note" });
  }
});

// DELETE NOTE
app.delete("/api/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let notes = await readNotes();
    
    const initialLength = notes.length;
    notes = notes.filter(n => String(n.id) !== id && String(n._id) !== id);
    
    if (notes.length === initialLength) {
      return res.status(404).json({ message: "Note not found" });
    }
    
    await writeNotes(notes);
    res.json({ success: true, message: "Note deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to delete note" });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});