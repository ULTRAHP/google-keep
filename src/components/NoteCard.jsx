function NoteCard({
  note,
  editNote,
  deleteNote,
  archiveNote,
}) {
  return (
    <div
      className="rounded-xl shadow-md p-4 md:p-5 hover:shadow-lg transition duration-300"
      style={{
        backgroundColor: note.color,
      }}
    >
      {/* Title */}
      <h2 className="font-bold text-lg md:text-xl text-slate-800 break-words">
        {note.title}
      </h2>

      {/* Description */}
      <p className="text-slate-600 mt-3 text-sm md:text-base break-words">
        {note.description}
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-2 mt-5">

        <button
          onClick={() => editNote(note)}
          className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
        >
          Edit
        </button>

        <button
          onClick={() => deleteNote(note.id)}
          className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
        >
          Delete
        </button>

        <button
          onClick={() => archiveNote(note.id)}
          className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
        >
          Archive
        </button>

      </div>
    </div>
  );
}

export default NoteCard;