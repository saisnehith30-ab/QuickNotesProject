"use client";

import { useEffect, useState } from "react";

const API_URL = "https://quicknotes-backend-irle.onrender.com";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Get all notes
  const fetchNotes = async () => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/api/notes`);

      if (!response.ok) {
        throw new Error("Failed to fetch notes");
      }

      const data = await response.json();
      setNotes(data);
    } catch (err) {
      console.error(err);
      setError("Could not connect to the backend.");
    } finally {
      setLoading(false);
    }
  };

  // Load notes when page opens
  useEffect(() => {
    fetchNotes();
  }, []);

  // Create a new note
  const addNote = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please enter both title and content.");
      return;
    }

    try {
      setSaving(true);
      setError("");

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
        throw new Error("Failed to create note");
      }

      const newNote = await response.json();

      setNotes((currentNotes) => [...currentNotes, newNote]);

      // Clear form
      setTitle("");
      setContent("");
    } catch (err) {
      console.error(err);
      setError("Could not save the note.");
    } finally {
      setSaving(false);
    }
  };

  // Delete a note
  const deleteNote = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setError("");

      const response = await fetch(`${API_URL}/api/notes/${id}`, {
        method: "DELETE",
      });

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
    <main
      style={{
        minHeight: "100vh",
        background: "#f4f7fb",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "35px",
          }}
        >
          <h1
            style={{
              fontSize: "42px",
              marginBottom: "10px",
              color: "#222",
            }}
          >
            QuickNotes
          </h1>

          <p
            style={{
              color: "#666",
              fontSize: "18px",
            }}
          >
            Create, view and delete your notes
          </p>
        </div>

        {/* Create Note Form */}
        <section
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
            marginBottom: "30px",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: "#222",
            }}
          >
            Create a New Note
          </h2>

          <form onSubmit={addNote}>
            <input
              type="text"
              placeholder="Note title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                width: "100%",
                padding: "13px",
                marginBottom: "15px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                fontSize: "16px",
                boxSizing: "border-box",
              }}
            />

            <textarea
              placeholder="Write your note here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="5"
              style={{
                width: "100%",
                padding: "13px",
                marginBottom: "15px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                fontSize: "16px",
                resize: "vertical",
                boxSizing: "border-box",
              }}
            />

            <button
              type="submit"
              disabled={saving}
              style={{
                background: saving ? "#999" : "#2563eb",
                color: "white",
                border: "none",
                padding: "13px 22px",
                borderRadius: "8px",
                fontSize: "16px",
                cursor: saving ? "not-allowed" : "pointer",
              }}
            >
              {saving ? "Saving..." : "Add Note"}
            </button>
          </form>
        </section>

        {/* Error Message */}
        {error && (
          <div
            style={{
              background: "#ffe5e5",
              color: "#c62828",
              padding: "15px",
              borderRadius: "8px",
              marginBottom: "20px",
            }}
          >
            {error}
          </div>
        )}

        {/* Notes Section */}
        <section>
          <h2
            style={{
              color: "#222",
              marginBottom: "20px",
            }}
          >
            My Notes
          </h2>

          {loading ? (
            <p style={{ color: "#666" }}>Loading notes...</p>
          ) : notes.length === 0 ? (
            <div
              style={{
                background: "white",
                padding: "30px",
                borderRadius: "12px",
                textAlign: "center",
                boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
              }}
            >
              <p
                style={{
                  color: "#666",
                  fontSize: "17px",
                }}
              >
                No notes yet. Create your first note above!
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "20px",
              }}
            >
              {notes.map((note) => (
                <div
                  key={note.id}
                  style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "12px",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
                    display: "flex",
                    flexDirection: "column",
                    minHeight: "180px",
                  }}
                >
                  <h3
                    style={{
                      marginTop: 0,
                      marginBottom: "10px",
                      color: "#222",
                      fontSize: "21px",
                    }}
                  >
                    {note.title}
                  </h3>

                  <p
                    style={{
                      color: "#555",
                      lineHeight: "1.6",
                      whiteSpace: "pre-wrap",
                      flex: 1,
                    }}
                  >
                    {note.content}
                  </p>

                  <button
                    onClick={() => deleteNote(note.id)}
                    style={{
                      background: "#dc2626",
                      color: "white",
                      border: "none",
                      padding: "10px 15px",
                      borderRadius: "7px",
                      cursor: "pointer",
                      fontSize: "14px",
                      alignSelf: "flex-start",
                    }}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}