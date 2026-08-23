"use client";

import { useEffect, useState } from "react";

const API_URL = "https://quicknotes-backend-irle.onrender.com";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
      setError("Could not connect to the backend.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/notes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          content
        })
      });

      if (!response.ok) {
        throw new Error("Failed to add note");
      }

      setTitle("");
      setContent("");

      await fetchNotes();
    } catch (err) {
      setError("Could not add the note.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteNote = async (id) => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/api/notes/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete note");
      }

      await fetchNotes();
    } catch (err) {
      setError("Could not delete the note.");
      console.error(err);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background: "#f5f7fb",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto"
        }}
      >
        <h1
          style={{
            fontSize: "42px",
            marginBottom: "8px"
          }}
        >
          QuickNotes
        </h1>

        <p
          style={{
            color: "#666",
            marginBottom: "30px"
          }}
        >
          Your simple online notes app
        </p>

        <form
          onSubmit={addNote}
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            marginBottom: "30px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
          }}
        >
          <input
            type="text"
            placeholder="Note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "12px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              fontSize: "16px",
              boxSizing: "border-box"
            }}
          />

          <textarea
            placeholder="Write your note..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="5"
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "12px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              fontSize: "16px",
              resize: "vertical",
              boxSizing: "border-box"
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "12px 20px",
              border: "none",
              borderRadius: "8px",
              background: "#111827",
              color: "white",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            {loading ? "Adding..." : "Add Note"}
          </button>
        </form>

        {error && (
          <p
            style={{
              color: "red",
              marginBottom: "20px"
            }}
          >
            {error}
          </p>
        )}

        <h2>My Notes</h2>

        {notes.length === 0 ? (
          <p style={{ color: "#666" }}>No notes yet.</p>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "12px",
                marginBottom: "15px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
              }}
            >
              <h3>{note.title}</h3>

              <p
                style={{
                  whiteSpace: "pre-wrap",
                  color: "#444"
                }}
              >
                {note.content}
              </p>

              <button
                onClick={() => deleteNote(note.id)}
                style={{
                  padding: "8px 14px",
                  border: "none",
                  borderRadius: "6px",
                  background: "#dc2626",
                  color: "white",
                  cursor: "pointer"
                }}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </main>
  );
}