export default function NoteCard({
  note,
  onEdit,
  onDelete,
}) {
  return (
    <div className="note-card">
      <h3>{note.title}</h3>

      <p>{note.content}</p>

      <button
        className="edit-button"
        onClick={() => onEdit(note)}
      >
        Edit
      </button>

      <button
        className="delete-button"
        onClick={() => onDelete(note.id)}
      >
        Delete
      </button>
    </div>
  );
}