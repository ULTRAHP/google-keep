function Archive({
  archiveNotes,
  setArchiveNotes,
  notes,
  setNotes,
}) {
  const restoreNote = (id) => {
    const noteToRestore = archiveNotes.find(
      (note) => note.id === id
    );

    setNotes([...notes, noteToRestore]);

    setArchiveNotes(
      archiveNotes.filter(
        (note) => note.id !== id
      )
    );
  };

  const deleteArchivedNote = (id) => {
    setArchiveNotes(
      archiveNotes.filter(
        (note) => note.id !== id
      )
    );
  };

  return (
    <div className="px-3 sm:px-4 md:px-0">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">
        📦 Archive
      </h1>

      {archiveNotes.length === 0 ? (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow text-center">
          <p className="text-gray-500 text-sm sm:text-base">
            No archived notes
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

          {archiveNotes.map((note) => (
            <div
              key={note.id}
              className="bg-white rounded-xl shadow p-4"
            >
              <h2 className="font-bold text-lg break-words">
                {note.title}
              </h2>

              <p className="text-gray-600 mt-2 text-sm sm:text-base break-words">
                {note.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-2 mt-4">

                <button
                  onClick={() =>
                    restoreNote(note.id)
                  }
                  className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Restore
                </button>

                <button
                  onClick={() =>
                    deleteArchivedNote(note.id)
                  }
                  className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Delete
                </button>

              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default Archive;