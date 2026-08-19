"use client";

import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // GET ALL NOTES
  // ==========================================

  const fetchNotes = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/notes"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch notes");
      }

      const data = await response.json();

      setNotes(data);
    } catch (error) {
      console.error("Error fetching notes:", error);

      setError(
        "Unable to connect to the backend server. Make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Load notes when page opens
  useEffect(() => {
    fetchNotes();
  }, []);

  // ==========================================
  // CREATE NOTE
  // ==========================================

  const addNote = async (event) => {
    event.preventDefault();

    setError("");

    if (!title.trim() || !content.trim()) {
      alert("Please enter both title and content.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/notes",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            title: title,
            content: content,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add note");
      }

      // Clear form
      setTitle("");
      setContent("");

      // Reload notes
      fetchNotes();
    } catch (error) {
      console.error("Error adding note:", error);

      setError("Unable to add note.");
    }
  };

  // ==========================================
  // DELETE NOTE
  // ==========================================

  const deleteNote = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmed) {
      return;
    }

    setError("");

    try {
      const response = await fetch(
        `http://localhost:5000/api/notes/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete note");
      }

      // Reload notes
      fetchNotes();
    } catch (error) {
      console.error("Error deleting note:", error);

      setError("Unable to delete note.");
    }
  };

  // ==========================================
  // EDIT / UPDATE NOTE
  // ==========================================

  const editNote = async (note) => {
    const newTitle = window.prompt(
      "Enter new title:",
      note.title
    );

    // User clicked Cancel
    if (newTitle === null) {
      return;
    }

    const newContent = window.prompt(
      "Enter new content:",
      note.content
    );

    // User clicked Cancel
    if (newContent === null) {
      return;
    }

    // Empty validation
    if (!newTitle.trim() || !newContent.trim()) {
      alert("Title and content cannot be empty.");
      return;
    }

    setError("");

    try {
      const response = await fetch(
        `http://localhost:5000/api/notes/${note.id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            title: newTitle,
            content: newContent,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update note");
      }

      // Reload notes
      fetchNotes();
    } catch (error) {
      console.error("Error updating note:", error);

      setError("Unable to update note.");
    }
  };

  // ==========================================
  // SEARCH NOTES
  // ==========================================

  const filteredNotes = notes.filter((note) => {
    const searchText = search.toLowerCase();

    return (
      note.title.toLowerCase().includes(searchText) ||
      note.content.toLowerCase().includes(searchText)
    );
  });

  // ==========================================
  // PAGE UI
  // ==========================================

  return (
    <>
      {/* NAVBAR */}

      <Navbar />

      <main>
        {/* TITLE */}

        <h1>📝 Quick Notes</h1>

        <p className="subtitle">
          Keep your thoughts organized in one place
        </p>

        {/* ERROR MESSAGE */}

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        {/* CREATE NOTE FORM */}

        <NoteForm
          title={title}
          content={content}
          setTitle={setTitle}
          setContent={setContent}
          onSubmit={addNote}
        />

        {/* NOTES SECTION */}

        <h2>
          My Notes ({notes.length})
        </h2>

        {/* SEARCH */}

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        {/* LOADING */}

        {loading ? (
          <p className="loading">
            Loading notes...
          </p>
        ) : filteredNotes.length === 0 ? (
          /* NO NOTES */

          <p className="empty-message">
            {search
              ? "No matching notes found."
              : "No notes available. Create your first note!"}
          </p>
        ) : (
          /* NOTES */

          <div className="notes-grid">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={editNote}
                onDelete={deleteNote}
              />
            ))}
          </div>
        )}

        {/* ABOUT SECTION */}

        <section
          id="about"
          className="about-section"
        >
          <h2>About QuickNotes</h2>

          <p>
            QuickNotes is a simple note management
            application that allows users to create,
            view, edit, search and delete notes.
          </p>

          <p>
            This project uses Next.js for the frontend
            and Node.js with Express for the backend.
          </p>

          <p>
            Notes are stored in a JSON file on the
            backend.
          </p>
        </section>
      </main>
    </>
  );
}