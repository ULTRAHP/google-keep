import NoteCard from "./NoteCard";

function NotesGrid({
  notes,
  editNote,
  deleteNote,
  archiveNote,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-6 sm:mt-8">

      {notes.length > 0 ? (
        notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            editNote={editNote}
            deleteNote={deleteNote}
            archiveNote={archiveNote}
          />
        ))
      ) : (
        <div className="col-span-full text-center text-yellow-500 text-sm sm:text-base py-10">
          No Notes Found
        </div>
      )}

    </div>
  );
}

export default NotesGrid;