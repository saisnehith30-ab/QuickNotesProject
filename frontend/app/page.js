"use client";

import { useEffect, useState } from "react";
import "./globals.css";

const API_URL = "https://quicknotes-backend-irle.onrender.com";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  const fetchNotes = async () => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/api/notes`);

      if (!response.ok) {
        throw new Error("Failed to load notes");
      }

      const data = await response.json();
      setNotes(data);
    } catch (err) {
      console.error(err);
      setError("Could not connect to the backend.");
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please enter both title and content.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      if (editingId) {
        const response = await fetch(
          `${API_URL}/api/notes/${editingId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              title: title.trim(),
              content: content.trim(),
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to update note");
        }

        const updatedNote = await response.json();

        setNotes((currentNotes) =>
          currentNotes.map((note) =>
            note.id === editingId ? updatedNote : note
          )
        );

        setEditingId(null);
      } else {
        const response = await fetch(`${API_URL}/api/notes`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: title.trim(),
            content: content.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error("Failed to add note");
        }

        const newNote = await response.json();

        setNotes((currentNotes) => [
          ...currentNotes,
          newNote,
        ]);
      }

      setTitle("");
      setContent("");
    } catch (err) {
      console.error(err);
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
  };

  const deleteNote = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) return;

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/notes/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete note");
      }

      setNotes((currentNotes) =>
        currentNotes.filter((note) => note.id !== id)
      );
    } catch (err) {
      console.error(err);
      setError("Could not delete the note.");
    }
  };

  return (
    <main className={`app ${darkMode ? "dark" : "light"}`}>
      {/* Animated background */}
      <div className="background">
        <div className="blob blob1"></div>
        <div className="blob blob2"></div>
        <div className="blob blob3"></div>
      </div>

      <div className="container">
        {/* NAVBAR */}
        <nav className="navbar glass">
          <div className="logo">
            <div className="logoIcon">✓</div>
            <span>QuickNotes</span>
          </div>

          <button
            className="themeButton"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </nav>

        {/* HERO */}
        <section className="hero">
          <div className="heroBadge">
              Your thoughts, beautifully organized
          </div>

          <h1>
            Capture ideas.
            <br />
            <span>Keep them forever.</span>
          </h1>

          <p>
            A simple, beautiful and fast place for all your
            thoughts and ideas.
          </p>
        </section>

        {/* FORM */}
        <section className="formCard glass">
          <div className="formHeader">
            <div>
              <span className="formIcon">
                {editingId ? "✏️" : "📝"}
              </span>

              <h2>
                {editingId
                  ? "Edit your note"
                  : "Create a new note"}
              </h2>
            </div>

            {editingId && (
              <button
                className="cancelButton"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <input
              className="input"
              type="text"
              placeholder="Give your note a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              className="input textarea"
              placeholder="Start writing your thoughts..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
            />

            <button
              className="primaryButton"
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : editingId
                ? "✓ Update Note"
                : "+ Add Note"}
            </button>
          </form>
        </section>

        {/* ERROR */}
        {error && (
          <div className="error glass">
            ⚠️ {error}
          </div>
        )}

        {/* NOTES */}
        <section className="notesSection">
          <div className="sectionHeader">
            <div>
              <p className="sectionLabel">YOUR COLLECTION</p>
              <h2>My Notes</h2>
            </div>

            <div className="noteCount">
              {notes.length}{" "}
              {notes.length === 1 ? "note" : "notes"}
            </div>
          </div>

          {notes.length === 0 ? (
            <div className="empty glass">
              <div className="emptyIcon">📝</div>

              <h3>No notes yet</h3>

              <p>
                Your thoughts are waiting to be captured.
              </p>
            </div>
          ) : (
            <div className="notesGrid">
              {notes.map((note, index) => (
                <article
                  className="noteCard glass"
                  key={note.id}
                  style={{
                    animationDelay: `${index * 80}ms`,
                  }}
                >
                  <div className="noteTop">
                    <div className="noteDot"></div>

                    <span className="noteNumber">
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{note.title}</h3>

                  <p>{note.content}</p>

                  <div className="noteActions">
                    <button
                      className="editButton"
                      onClick={() => startEdit(note)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="deleteButton"
                      onClick={() => deleteNote(note.id)}
                    >
                      🗑 Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        
      </div>
    </main>
  );
}