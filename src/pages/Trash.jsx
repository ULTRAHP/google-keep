function Trash({ trashNotes }) {
  return (
    <div className="px-3 sm:px-4 md:px-0">

      <h1 className="text-2xl sm:text-3xl font-bold mb-6">
        🗑 Trash
      </h1>

      {trashNotes.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-6 sm:p-8 text-center">
          <p className="text-gray-500 text-sm sm:text-base">
            Trash is empty
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

          {trashNotes.map((note) => (
            <div
              key={note.id}
              className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
            >
              <h2 className="font-bold text-lg break-words">
                {note.title}
              </h2>

              <p className="mt-2 text-gray-600 text-sm sm:text-base break-words">
                {note.description}
              </p>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Trash;