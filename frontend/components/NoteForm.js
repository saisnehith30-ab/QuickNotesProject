export default function NoteForm({
  title,
  content,
  setTitle,
  setContent,
  onSubmit,
}) {
  return (
    <div className="form-box">
      <h2>Create a New Note</h2>

      <form onSubmit={onSubmit}>
        <label>Title</label>

        <input
          type="text"
          placeholder="Enter note title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <br />
        <br />

        <label>Content</label>

        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows="5"
        />

        <button className="add-button" type="submit">
          + Add Note
        </button>
      </form>
    </div>
  );
}